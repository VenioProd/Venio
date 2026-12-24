/**
 * Reprend les plateformes de démonstration depuis leur dossier source, les assemble, refait leurs captures et
 * met à jour les données du portfolio.
 *
 *   npm run sync:demos -- <dossier source> [--seulement avocats,joaillier] [--sans-captures] [--malgre-defauts]
 *
 * Chaque plateforme est d'abord assemblée à part et ouverte sous la politique de sécurité de production. Elle ne
 * remplace la version en place que si ses faces s'affichent sans erreur : on peut donc relancer la commande
 * pendant que les sources changent.
 *
 * Écrit (et seulement là) :
 *   public/demos/apps/<slug>/       la plateforme assemblée (un script, une feuille, ses images)
 *   public/demos/<slug>/index.html  la page qui l'ouvre, sous la barre « Retour à Venio »
 *   public/portfolio/demos/         les captures, nommées par leur contenu
 *   src/content/demos.generated.json
 *
 * Le dossier source n'est jamais modifié. Les textes des pages vivent dans src/i18n/{fr,en}/pubDemos.ts,
 * la liste des plateformes dans scripts/demos/plateformes.json.
 */
import { createHash } from 'node:crypto'
import http from 'node:http'
import { cp, mkdir, mkdtemp, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, extname, join, normalize, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from '@playwright/test'
import { build, transform } from 'esbuild'
import sharp from 'sharp'

const RACINE = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const PUBLIC = join(RACINE, 'public')
const DEMOS = join(PUBLIC, 'demos')
const CAPTURES = join(PUBLIC, 'portfolio/demos')
const DONNEES = join(RACINE, 'src/content/demos.generated.json')
const MODELES = join(RACINE, 'scripts/demos')
const MEDIAS = /\.(webp|avif|jpe?g|png|svg|json|bin|glb|hdr|mp4|webm|mp3|woff2)$/i
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
}
// Politique de sécurité de production (backend/src/index.ts et les valeurs par défaut de helmet).
const CSP =
  "default-src 'self'; script-src 'self'; script-src-attr 'none'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: blob:; connect-src 'self'; media-src 'self' blob: data:; frame-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'"

const args = process.argv.slice(2)
const sansCaptures = args.includes('--sans-captures')
const malgreDefauts = args.includes('--malgre-defauts')
const iSeul = args.indexOf('--seulement')
const seulement = iSeul >= 0 ? args[iSeul + 1].split(',') : null
const source = args.find((a, i) => !a.startsWith('--') && (iSeul < 0 || i !== iSeul + 1))
if (!source) {
  console.error(
    'Usage : npm run sync:demos -- <dossier source> [--seulement slug,slug] [--sans-captures] [--malgre-defauts]',
  )
  process.exit(1)
}
const SOURCE = resolve(source)
if ((SOURCE + sep).startsWith(DEMOS + sep) || (DEMOS + sep).startsWith(SOURCE + sep)) {
  console.error('Le dossier source et public/demos se recouvrent : rien n’a été fait.')
  process.exit(1)
}

const ATELIER = await mkdtemp(join(tmpdir(), 'venio-demos-'))
const empreinte = (contenu) => createHash('sha256').update(contenu).digest('hex').slice(0, 10)
const echapper = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
const lister = async (d) =>
  (
    await Promise.all(
      (await readdir(d, { withFileTypes: true })).map((x) =>
        x.isDirectory() ? lister(join(d, x.name)) : [join(d, x.name)],
      ),
    )
  ).flat()
const poids = async (d) =>
  (await Promise.all((await lister(d)).map(async (f) => (await stat(f)).size))).reduce((a, b) => a + b, 0)
const mo = (n) => `${(n / 1048576).toFixed(1).replace('.', ',')} Mo`

/** Fichiers partagés par les plateformes, et la barre Venio. */
async function assemblerCommun() {
  const commun = join(DEMOS, 'apps/commun')
  await rm(commun, { recursive: true, force: true })
  await mkdir(commun, { recursive: true })
  await cp(join(SOURCE, 'commun/fonts.css'), join(commun, 'fonts.css'))
  await cp(join(SOURCE, 'commun/fonts'), join(commun, 'fonts'), { recursive: true })
  const gsap = join(SOURCE, 'commun/vendor/gsap.min.js')
  if (await stat(gsap).catch(() => null)) await cp(gsap, join(commun, 'vendor/gsap.min.js'))

  const coque = join(DEMOS, 'coque')
  await rm(coque, { recursive: true, force: true })
  await mkdir(coque, { recursive: true })
  const police = (await readdir(join(PUBLIC, 'fonts'))).find((f) => /^geist.*\.woff2$/i.test(f) && !/mono|ext/i.test(f))
  const css = (
    await transform((await readFile(join(MODELES, 'coque.css'), 'utf8')).replace('__POLICE__', `/fonts/${police}`), {
      loader: 'css',
      minify: true,
    })
  ).code
  const js = (
    await transform(await readFile(join(MODELES, 'coque.js'), 'utf8'), { loader: 'js', minify: true, charset: 'utf8' })
  ).code
  const noms = { css: `coque-${empreinte(css)}.css`, js: `coque-${empreinte(js)}.js` }
  await writeFile(join(coque, noms.css), css)
  await writeFile(join(coque, noms.js), js)
  return noms
}

/** « import(fichier) » avec une variable n'est pas suivi à l'assemblage : on énumère les fichiers que le module cite. */
function suivreImports(code) {
  const cites = [...new Set([...code.matchAll(/(['"])(\.\.?\/[^'"]+\.js)\1/g)].map((c) => c[2]))]
  const table = cites.map((c) => `${JSON.stringify(c)}: () => import(${JSON.stringify(c)})`).join(', ')
  return code.replace(/\bimport\(([A-Za-z_$][\w$]*)\)/g, (_, nom) => `({ ${table} })[${nom}]()`)
}

/** Un script et une feuille par plateforme, nommés par leur contenu, plus ses images. */
async function assembler({ dossier, slug }) {
  const src = join(SOURCE, dossier)
  const dst = join(ATELIER, slug)
  let page = await readFile(join(src, 'index.html'), 'utf8')
  const entree = /<script\s+type="module"\s+src="([^"]+)"/.exec(page)?.[1]
  if (!entree) throw new Error(`${dossier} : aucun <script type="module" src> dans index.html`)

  // import.meta.url change de dossier une fois assemblé : on le ramène à l'emplacement d'origine.
  const origine = {
    name: 'origine',
    setup: (b) => {
      // Un navigateur ne remonte pas au-dessus de la racine du site : « ../../../../commun » y trouve quand même commun/.
      b.onResolve({ filter: /^(\.\.\/)+commun\/vendor\// }, (a) => ({
        path: join(SOURCE, a.path.replace(/^(\.\.\/)+/, '')),
      }))
      b.onLoad({ filter: /\.js$/ }, async (a) => {
        const code = suivreImports(await readFile(a.path, 'utf8'))
        const lien = JSON.stringify(relative(src, a.path))
        return {
          contents: a.path.startsWith(src + sep)
            ? code.replaceAll('import.meta.url', `new URL(${lien}, document.baseURI).href`)
            : code,
          loader: 'js',
        }
      })
    },
  }
  const { outputFiles } = await build({
    // La mémoire partagée se règle avant que la plateforme ne lise ou n'écrive quoi que ce soit.
    stdin: {
      contents: `import ${JSON.stringify(join(MODELES, 'compat.js'))}\nimport ${JSON.stringify(join(MODELES, 'memoire.js'))}\nimport ${JSON.stringify(join(src, entree))}`,
      resolveDir: src,
    },
    define: { DEMO: JSON.stringify(dossier) },
    write: false,
    bundle: true,
    format: 'esm',
    minify: true,
    // La même cible que le site (vite.config.ts) ; les fonctions manquantes viennent de compat.js.
    target: ['es2020', 'edge88', 'firefox78', 'chrome87', 'safari14'],
    // esbuild écarte la déstructuration de Safari 14 pour un défaut marginal, sans savoir la convertir.
    supported: { destructuring: true },
    // Le résultat ne doit pas dépendre du tsconfig du dossier où se trouve la source.
    tsconfigRaw: '{}',
    charset: 'utf8',
    legalComments: 'none',
    logLevel: 'silent',
    plugins: [origine],
  })
  const js = outputFiles[0].contents
  const nomJs = `app-${empreinte(js)}.js`
  const cles = [...new Set(outputFiles[0].text.match(/venio-demo-\d[\w-]*/g))]
  if (!cles.length || cles.some((c) => c !== `venio-demo-${dossier}` && !c.startsWith(`venio-demo-${dossier}-`)))
    throw new Error(
      `${dossier} : ses clés de stockage doivent commencer par venio-demo-${dossier} (${cles.join(', ')})`,
    )

  // Les feuilles placées dans <noscript> restent à part : elles ne valent que sans JavaScript.
  const secours = (page.match(/<noscript>[\s\S]*?<\/noscript>/g) || []).join('')
  const aPart = [...secours.matchAll(/href="(css\/[^"]+)"/g)].map((f) => f[1])
  const feuilles = [...page.matchAll(/<link rel="stylesheet" href="(css\/[^"]+)">\s*/g)].filter(
    (f) => !aPart.includes(f[1]),
  )
  const css = (await Promise.all(feuilles.map((f) => readFile(join(src, f[1]), 'utf8')))).join('\n')
  const fusion = (await transform(css, { loader: 'css', minifyWhitespace: true, charset: 'utf8' })).code
  const nomCss = `css/tout-${empreinte(fusion)}.css`
  await mkdir(join(dst, 'css'), { recursive: true })
  await writeFile(join(dst, nomJs), js)
  await writeFile(join(dst, nomCss), fusion)
  for (const f of aPart) await cp(join(src, f), join(dst, f))
  // Feuilles que la page n'appelle pas : une face les ajoute à son ouverture, sous leur nom d'origine.
  const reunies = new Set([...feuilles.map((f) => f[1]), ...aPart])
  for (const f of await lister(join(src, 'css'))) {
    const nom = relative(src, f)
    if (!f.endsWith('.css') || reunies.has(nom)) continue
    const { code } = await transform(await readFile(f, 'utf8'), {
      loader: 'css',
      minifyWhitespace: true,
      charset: 'utf8',
    })
    await mkdir(dirname(join(dst, nom)), { recursive: true })
    await writeFile(join(dst, nom), code)
  }
  feuilles.forEach((f, i) => {
    page = page.replace(f[0], i ? '' : `<link rel="stylesheet" href="${nomCss}">\n`)
  })
  await writeFile(join(dst, 'index.html'), page.replace(entree, nomJs))
  for (const f of await lister(src)) {
    if (MEDIAS.test(f) && !/essai/.test(relative(src, f))) await cp(f, join(dst, relative(src, f)))
  }
  return poids(dst)
}

async function ecrireCoque({ slug, nom }, coque) {
  const n = echapper(nom)
  const app = `/demos/apps/${slug}/index.html`
  await rm(join(DEMOS, slug), { recursive: true, force: true })
  await mkdir(join(DEMOS, slug), { recursive: true })
  await writeFile(
    join(DEMOS, slug, 'index.html'),
    `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#07080a">
<title>${n}, plateforme de démonstration</title>
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/demos/coque/${coque.css}">
</head>
<body>
<header class="barre">
  <a class="retour" href="/realisations/plateformes/${slug}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M16 10H4m5-5-5 5 5 5" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><span data-en="Back to Venio">Retour à Venio</span></a>
  <p class="quoi"><b>${n}</b><span data-en="Fictional demo by Venio, in French">Entreprise fictive, démonstration de Venio</span></p>
  <a class="besoin" href="/contact?besoin=outil" data-en="Describe my need">Décrire mon besoin</a>
</header>
<iframe data-src="${app}" title="Plateforme de démonstration ${n}" data-titre-en="Demonstration platform ${n}" allow="fullscreen"></iframe>
<noscript><p><a href="${app}">Ouvrir ${n}</a></p></noscript>
<script src="/demos/coque/${coque.js}"></script>
</body>
</html>
`,
  )
}

async function servir() {
  const serveur = http.createServer(async (q, r) => {
    try {
      const chemin = normalize(decodeURIComponent(q.url.split('?')[0]))
      const dansAtelier = chemin.startsWith('/demos/apps/') && !chemin.startsWith('/demos/apps/commun/')
      const f = dansAtelier ? join(ATELIER, chemin.slice('/demos/apps/'.length)) : join(PUBLIC, chemin)
      if (!f.startsWith((dansAtelier ? ATELIER : PUBLIC) + sep)) throw new Error('hors du dossier')
      const b = await readFile(f)
      r.writeHead(200, {
        'content-type': TYPES[extname(f)] || 'application/octet-stream',
        'content-security-policy': CSP,
      }).end(b)
    } catch {
      r.writeHead(404).end()
    }
  })
  await new Promise((ok) => serveur.listen(0, '127.0.0.1', ok))
  return serveur
}

const BUREAU = { viewport: { width: 1440, height: 900 }, locale: 'fr-FR', timezoneId: 'Europe/Paris' }
const POCHE = { ...BUREAU, viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }
const vues = (p) => [
  { cle: 'site', route: '#/', options: BUREAU, attente: 5500 },
  { cle: 'client', route: '#/client', options: BUREAU, attente: 2600 },
  { cle: 'gestion', route: '#/gestion', options: BUREAU, attente: 2600 },
  { cle: 'signature', route: p.signature, options: BUREAU, attente: 3600 },
  { cle: 'mobile', route: '#/client', options: POCHE, attente: 2600 },
]

/** Photographie une face et l'enregistre en deux largeurs ; renvoie aussi les défauts rencontrés. */
async function capturer(navigateur, base, p, vue) {
  const contexte = await navigateur.newContext(vue.options)
  const page = await contexte.newPage()
  const defauts = []
  page.on('console', (m) => m.type() === 'error' && defauts.push(m.text()))
  page.on('pageerror', (e) => defauts.push(e.message))
  page.on('response', (r) => r.status() >= 400 && defauts.push(`${r.status()} ${r.url()}`))
  try {
    await page.goto(`${base}/demos/apps/${p.slug}/index.html${vue.route}`, { waitUntil: 'load' })
    await page.waitForTimeout(vue.attente)
    // Certains espaces client s'ouvrent sur un choix de personne : on entre chez celle indiquée dans plateformes.json.
    if (p.clicClient && vue.route === '#/client') {
      const personne = page.getByText(p.clicClient).first()
      if (await personne.isVisible()) {
        await personne.click()
        await page.waitForTimeout(1200)
      }
    }
    const png = await page.screenshot({ type: 'png' })
    const largeurs = vue.cle === 'mobile' ? [390] : [1440, 720]
    const fichiers = {}
    for (const l of largeurs) {
      const webp = await sharp(png)
        .resize({ width: l })
        .webp({ quality: l === 1440 ? 76 : 72, effort: 5 })
        .toBuffer()
      const nom = `${p.slug}-${vue.cle}-${l}-${empreinte(webp)}.webp`
      await writeFile(join(CAPTURES, nom), webp)
      fichiers[l] = `/portfolio/demos/${nom}`
    }
    return { cle: vue.cle, fichiers, defauts }
  } finally {
    await contexte.close()
  }
}

const catalogue = JSON.parse(await readFile(join(MODELES, 'plateformes.json'), 'utf8'))
const presents = (await readdir(SOURCE)).filter((d) => /^\d\d-/.test(d))
for (const d of presents)
  if (!catalogue.some((p) => p.dossier === d)) console.warn(`! ${d} : absent de scripts/demos/plateformes.json, ignoré`)
const manquants = catalogue.filter((p) => !presents.includes(p.dossier))
if (manquants.length) {
  console.error(`Dossiers introuvables dans la source : ${manquants.map((p) => p.dossier).join(', ')}`)
  process.exit(1)
}
const choisis = catalogue.filter((p) => !seulement || seulement.includes(p.slug))
const anciennes = JSON.parse(await readFile(DONNEES, 'utf8').catch(() => '[]'))
const resultats = new Map(anciennes.map((d) => [d.slug, d]))

const coque = await assemblerCommun()
await Promise.all(catalogue.map((p) => ecrireCoque(p, coque)))
const assemblees = []
const nouvelles = new Map()
const echecs = []
await Promise.all(
  choisis.map(async (p) => {
    try {
      const octets = await assembler(p)
      nouvelles.set(p.slug, {
        slug: p.slug,
        nom: p.nom,
        vue: p.signature,
        octets,
        captures: resultats.get(p.slug)?.captures,
      })
      assemblees.push(p)
    } catch (e) {
      echecs.push(p.slug)
      const detail =
        e.errors?.map((x) => `${x.location?.file.split('/').slice(-3).join('/')} : ${x.text}`).join('\n    ') ||
        e.message
      console.error(`x ${p.slug} : source à réparer, version en place conservée\n    ${detail}`)
    }
  }),
)
console.log(`${assemblees.length} plateforme(s) assemblée(s) sur ${choisis.length}`)

const defectueuses = new Set()
if (!sansCaptures) {
  await mkdir(CAPTURES, { recursive: true })
  const serveur = await servir()
  const base = `http://127.0.0.1:${serveur.address().port}`
  const navigateur = await chromium.launch({ args: ['--use-angle=metal', '--enable-webgl', '--ignore-gpu-blocklist'] })
  const file = assemblees.flatMap((p) => vues(p).map((v) => [p, v]))
  for (const p of assemblees) nouvelles.get(p.slug).captures = {}
  const ouvrier = async () => {
    for (let t = file.shift(); t; t = file.shift()) {
      const [p, vue] = t
      const r = await capturer(navigateur, base, p, vue)
      nouvelles.get(p.slug).captures[r.cle] = r.fichiers
      if (r.defauts.length) {
        defectueuses.add(p.slug)
        const uniques = [...new Set(r.defauts)]
        console.warn(
          `! ${p.slug} ${vue.route} : ${uniques.slice(0, 2).join(' ; ')}${uniques.length > 2 ? ` (et ${uniques.length - 2} autres)` : ''}`,
        )
      }
    }
  }
  try {
    await Promise.all(Array.from({ length: 6 }, ouvrier))
  } finally {
    await navigateur.close()
    serveur.close()
  }
}

for (const p of assemblees) {
  if (defectueuses.has(p.slug) && !malgreDefauts) {
    echecs.push(p.slug)
    console.error(`x ${p.slug} : la nouvelle version a des erreurs, version en place conservée`)
    continue
  }
  const dst = join(DEMOS, 'apps', p.slug)
  await rm(dst, { recursive: true, force: true })
  await cp(join(ATELIER, p.slug), dst, { recursive: true })
  resultats.set(p.slug, nouvelles.get(p.slug))
}
await rm(ATELIER, { recursive: true, force: true })

const donnees = catalogue.map((p) => resultats.get(p.slug)).filter((d) => d?.captures)
for (const d of donnees)
  d.captures = Object.fromEntries(['site', 'client', 'gestion', 'signature', 'mobile'].map((c) => [c, d.captures[c]]))
await writeFile(DONNEES, JSON.stringify(donnees, null, 2) + '\n')

// Les captures qui ne servent plus sont retirées ; ce dossier n'appartient qu'à ce script.
const gardees = new Set(
  donnees.flatMap((d) => Object.values(d.captures).flatMap((c) => Object.values(c).map((f) => f.split('/').pop()))),
)
for (const f of await readdir(CAPTURES).catch(() => []))
  if (f.endsWith('.webp') && !gardees.has(f)) await rm(join(CAPTURES, f))

const textes = await readFile(join(RACINE, 'src/i18n/fr/pubDemos.ts'), 'utf8').catch(() => '')
for (const p of catalogue)
  if (!textes.includes(`'pubDemos.${p.slug}.`)) console.warn(`! ${p.slug} : aucun texte dans src/i18n/fr/pubDemos.ts`)
console.log(`Plateformes : ${mo(await poids(DEMOS))}, captures : ${mo(await poids(CAPTURES).catch(() => 0))}`)
if (echecs.length) {
  console.error(`À relancer : --seulement ${echecs.join(',')}`)
  process.exitCode = 1
}
