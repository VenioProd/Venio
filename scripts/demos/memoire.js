// Les démonstrations partagent la mémoire du navigateur avec le site Venio, l'espace client et l'administration.
// Ce module, assemblé avant chacune par sync-demos.mjs, plafonne la place qu'elles prennent ensemble : au-delà, les
// moins récemment ouvertes sont libérées. Il ne retire que des clés « venio-demo-… », jamais celles d'une autre partie du site.
/* global DEMO -- dossier de la plateforme (« 03-architecte »), écrit à l'assemblage */
const PREFIXE = 'venio-demo-'
const JOURNAL = 'venio-demos-ouvertes'
const MOI = PREFIXE + DEMO
// En octets, sur environ 5,2 millions : le reste est pour les espaces privés.
const PLAFOND = 3_000_000

const estDemo = (cle) => cle.startsWith(PREFIXE)
const estAMoi = (cle) => cle === MOI || cle.startsWith(`${MOI}-`)
// Safari compte deux octets par caractère dès qu'un texte sort de l'alphabet latin de base (’, €, espace fine).
const octets = (texte) => texte.length * (/[^\0-\xff]/.test(texte) ? 2 : 1)

try {
  const demos = () => Object.keys(localStorage).filter(estDemo)
  const poser = Storage.prototype.setItem
  const lireJournal = () => {
    try {
      return JSON.parse(localStorage.getItem(JOURNAL)) || {}
    } catch {
      return {}
    }
  }
  const noter = (dates) => {
    try {
      poser.call(localStorage, JOURNAL, JSON.stringify(dates))
    } catch {
      /* sans journal, l'ordre est celui des noms */
    }
  }
  const dater = (cles) => {
    const dates = lireJournal()
    noter(Object.fromEntries(demos().map((c) => [c, cles.includes(c) ? Date.now() : (dates[c] ?? 0)])))
  }
  /** Fait de la place pour écrire `valeur` sous `cle`, sans jamais toucher à la démonstration en cours. */
  const liberer = (cle, valeur, plafond) => {
    const dates = lireJournal()
    const poids = new Map(
      demos()
        .filter((c) => c !== cle)
        .map((c) => [c, octets(c) + octets(localStorage.getItem(c) ?? '')]),
    )
    let total = [...poids.values()].reduce((s, p) => s + p, octets(cle) + octets(valeur))
    const retirees = []
    for (const c of [...poids.keys()].filter((c) => !estAMoi(c)).sort((a, b) => (dates[a] ?? 0) - (dates[b] ?? 0))) {
      if (total <= plafond) break
      total -= poids.get(c)
      retirees.push(c)
      delete dates[c]
    }
    if (!retirees.length) return
    // Le journal d'abord : c'est à lui que les autres onglets reconnaissent une libération.
    noter(dates)
    for (const c of retirees) localStorage.removeItem(c)
  }

  dater(demos().filter(estAMoi))

  Storage.prototype.setItem = function (cle, valeur) {
    const k = String(cle)
    if (!estDemo(k) || this !== localStorage) return poser.call(this, cle, valeur)
    const v = String(valeur)
    liberer(k, v, PLAFOND)
    try {
      poser.call(this, k, v)
    } catch {
      liberer(k, v, 0)
      poser.call(this, k, v)
    }
    dater([k])
  }

  // Une démonstration libérée par une autre, mais encore ouverte dans un onglet, y garde ce qu'elle affiche.
  // Une remise à zéro demandée par le visiteur laisse sa ligne au journal : elle passe.
  addEventListener(
    'storage',
    (e) => {
      if (e.key && estAMoi(e.key) && e.newValue === null && !(e.key in lireJournal())) e.stopImmediatePropagation()
    },
    true,
  )
} catch {
  /* stockage refusé : la démonstration reste en mémoire vive */
}
