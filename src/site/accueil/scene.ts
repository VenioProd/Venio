/**
 * Scène d'assemblage de l'accueil.
 * Le CSS fixe la place finale de chaque module. Ici, on calcule des poses 3D autour de ces places :
 * ouverture → éclatée → un gros plan par module → emboîtement → l'écran vit.
 * Le défilement pilote les poses ; le ressort final et les petites histoires des modules ont leur propre horloge.
 */
import { gsap, ScrollTrigger } from '../moteur/gsap'
import { cibler, creerVie, euros, reduit } from '../moteur/outils'
import type { Demonter } from '../moteur/outils'

export interface TextesScene {
  aVenir: string
  enCours: string
  termine: string
  datePose: string
  revoir: string
}

interface Pose {
  x: number
  y: number
  z: number
  rx: number
  ry: number
  rz: number
  s: number
  v: number
  o: number
  c: number
  gx: number
  gy: number
}

const ORDRE = ['clients', 'dossiers', 'planning', 'espace', 'paiements']
const arrondi = (n: number) => Math.round(n * 1000) / 1000

export function monterScene(section: HTMLElement, textes: TextesScene): Demonter {
  const vie = creerVie()
  const { $, $$ } = cibler(section)
  const piste = $('.piste')
  const scene = $('.scene')
  const monde = $('.monde')
  const plaque = $('.plaque')
  const fond = $('.fond-noir')
  const curseur = $<SVGElement>('.curseur')
  const mods = ORDRE.map((nom) => $(`.mod-${nom}`))
  const legendes = $$('.legendes li')
  const reperes = $('.reperes')
  const petit = window.matchMedia('(max-width: 900px)')
  const borne = gsap.utils.clamp

  if (reduit() || window.innerHeight < 540) {
    section.classList.add('pose')
    return () => section.classList.remove('pose')
  }

  let monde3d = { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 1, amp: 1 }
  let socle = { x: 0, y: 0, z: 0, rx: 0, ry: 0, o: 1 }
  let poses: Pose[] = []
  let ecart = { v: 0 }
  let serre = mods.map(() => ({ v: 0 }))
  let entree: { modules: { v: number }[]; plaque: { v: number } } | null = null
  let temps: gsap.core.Timeline | null = null
  let defilement: ScrollTrigger | null = null
  let demos: { t: gsap.core.Timeline; la: boolean }[] = []
  let quotidien: gsap.core.Timeline | null = null
  let arrivees: number[] = []
  let finAssemblage = 9
  let echelle = 1
  let largeur = 0
  let hauteur = 0
  let hauteurEcran = window.innerHeight
  let nettete: { r: number; cx: number; cy: number }[] = []
  const pointeur = { x: 0, y: 0, vx: 0, vy: 0, vu: false }

  const etape = (selecteur: string, texte: string, faite: boolean) => {
    const li = $(selecteur)
    li.classList.toggle('avenir', !faite)
    $('small', li).textContent = texte
  }

  // Repères cliquables et bouton « revoir »
  const instants: number[] = []
  const boutons = legendes.map((legende, i) => {
    const bouton = document.createElement('button')
    bouton.type = 'button'
    bouton.textContent = $('h2', legende).textContent
    bouton.addEventListener('click', () => {
      const debut = section.getBoundingClientRect().top + window.scrollY
      window.scrollTo({ top: debut + instants[i] * hauteurEcran, behavior: 'smooth' })
    })
    reperes.append(bouton)
    return bouton
  })
  const revoir = document.createElement('button')
  revoir.type = 'button'
  revoir.className = 'revoir'
  revoir.textContent = textes.revoir
  revoir.addEventListener('click', () => {
    revoir.classList.remove('la')
    quotidien?.restart()
  })
  reperes.append(revoir)

  section.classList.add('anim')
  construire()
  gsap.ticker.add(rendre)
  {
    let l = window.innerWidth
    let h = window.innerHeight
    let minuterie = 0
    vie.ecouter(window, 'resize', () => {
      // Sur mobile, la barre d'adresse change la hauteur : on ne reconstruit que si l'écart compte.
      if (window.innerWidth === l && Math.abs(window.innerHeight - h) < 130) return
      l = window.innerWidth
      h = window.innerHeight
      window.clearTimeout(minuterie)
      minuterie = window.setTimeout(() => !vie.fini && construire(), 160)
    })
  }
  vie.ecouter<PointerEvent>(
    window,
    'pointermove',
    (event) => {
      if (event.pointerType === 'touch') return
      pointeur.vu = true
      pointeur.vx = (event.clientX / window.innerWidth) * 2 - 1
      pointeur.vy = (event.clientY / window.innerHeight) * 2 - 1
    },
    { passive: true },
  )
  void document.fonts?.ready.then(() => !vie.fini && ScrollTrigger.refresh())

  function construire() {
    defilement?.kill()
    temps?.kill()
    demos.forEach(({ t }) => t.kill())
    quotidien?.kill()
    const mobile = petit.matches
    mods.forEach((module) => module.style.removeProperty('zoom'))
    const vw = window.innerWidth
    const vh = scene.offsetHeight
    const L = monde.offsetWidth
    const H = monde.offsetHeight
    const nav = document.querySelector<HTMLElement>('.nav')?.offsetHeight ?? 68

    // Taille et place de l'écran assemblé
    const haut = nav + (mobile ? 26 + legendes[5].offsetHeight : 96)
    const pied = mobile ? 30 : 68
    const k = Math.min((vw - (mobile ? 24 : 110)) / L, (vh - haut - pied) / (H + (mobile ? 24 : 0)), mobile ? 1.5 : 1.3)
    const bas = pied + (mobile ? 24 * k : 0)
    const centreFinal = (haut + (vh - bas)) / 2 - vh / 2

    // Place de chaque module par rapport au centre de l'écran assemblé
    const place = mods.map((m) => ({
      x: m.offsetLeft + m.offsetWidth / 2 - L / 2,
      y: m.offsetTop + m.offsetHeight / 2 - H / 2,
      l: m.offsetWidth,
      h: m.offsetHeight,
    }))
    const coupe = (i: number) => (mobile ? [180, 0, 0, 164, 0][i] : 0)
    const z0 = mobile ? [44, 34, 20, 60, 28] : [12, 48, 26, 96, 44]
    const zE = mobile ? [390, 250, 125, 330, 60] : [130, 350, 220, 460, 80]

    const depart = mobile ? { rx: 44, ry: 0, rz: -20, s: 1.02 } : { rx: 36, ry: -8, rz: 12, s: 1.2 }
    monde3d = { x: mobile ? 14 : -10, y: vh * (mobile ? -0.17 : -0.085), z: 0, ...depart, amp: 1 }
    socle = { x: 0, y: 0, z: 0, rx: 0, ry: 0, o: 1 }
    poses = place.map((p, i) => {
      // Sens dans lequel le module attend, juste avant de se clipser
      const n = Math.hypot(p.x, p.y) || 1
      return {
        x: p.x,
        y: p.y,
        z: z0[i],
        rx: 0,
        ry: 0,
        rz: 0,
        s: 1,
        v: 0,
        o: 1,
        c: coupe(i),
        gx: (p.x / n) * (mobile ? 16 : 52),
        gy: (p.y / n) * (mobile ? 26 : 44),
      }
    })
    ecart = { v: 0 }
    serre = mods.map(() => ({ v: 0 }))

    // Gros plan
    const cadre = mobile
      ? { x: 0, y: vh * 0.075, l: vw - 40, h: vh * 0.5 }
      : { x: vw * 0.21, y: nav / 2 - 14, l: Math.min(vw * 0.475, 860), h: vh - nav - 120 }
    const gros = place.map((p) => ({
      x: cadre.x / k,
      y: cadre.y / k,
      s: Math.min(cadre.l / (p.l * k), cadre.h / (p.h * k), 1.95),
    }))
    // Les modules qui attendent se rangent en profondeur ; ceux qu'on a vus passent devant et sortent
    const attente = (i: number, d: number) =>
      mobile
        ? {
            x: 0,
            y: (vh * 0.36 + d * 26) / k,
            z: -170 * d,
            rx: 62,
            ry: 0,
            rz: -20,
            s: Math.min(1, 300 / place[i].l),
            v: 0.3 + d * 0.13,
            o: 1,
          }
        : {
            x: (vw * (0.31 + 0.13 * d)) / k,
            y: (-vh * 0.13 * d) / k,
            z: -520 * d,
            rx: 8,
            ry: -34,
            rz: 0,
            s: 1.15,
            v: 0.34 + d * 0.13,
            o: 1,
          }
    const sortie = mobile
      ? { x: 0, y: (-vh * 0.9) / k, z: 260, rx: -50, ry: 0, rz: 8, v: 0, o: 0 }
      : { x: (vw * 0.44) / k, y: (vh * 0.95) / k, z: 420, rx: -28, ry: 18, rz: -9, v: 0, o: 0 }

    const h0 = piste.offsetTop / vh // hauteur du texte d'ouverture, en écrans
    const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.inOut' } })
    temps = tl
    tl.set({}, {}, h0 + 3)

    // 1. Ouverture → vue éclatée, la nuit monte derrière
    gsap.set(fond, { yPercent: 62, scaleX: 0.84, borderRadius: '40px 40px 0 0' })
    tl.to(fond, { yPercent: 0, scaleX: 1, borderRadius: '0px 0px 0 0', duration: h0, ease: 'power1.inOut' }, 0)
    tl.to(
      monde3d,
      {
        rx: mobile ? 56 : 55,
        ry: 0,
        rz: mobile ? -40 : -36,
        s: mobile ? 0.7 : 0.8,
        x: mobile ? 4 : -30,
        y: vh * 0.15,
        amp: 0.8,
        duration: h0,
        ease: 'power1.inOut',
      },
      0,
    )
    tl.to(socle, { z: mobile ? -90 : -170, duration: h0, ease: 'power1.inOut' }, 0)
    poses.forEach((m, i) => tl.to(m, { z: zE[i], c: 0, duration: h0 * 0.85, ease: 'power1.inOut' }, h0 * 0.03 * i))

    // 2. Un gros plan par module
    const T0 = h0 + 0.1
    const aller = 0.24
    const pause = 0.235
    tl.to(monde3d, { rx: 0, ry: 0, rz: 0, s: 1, x: 0, y: 0, amp: 0.55, duration: aller + 0.04 }, T0)
    tl.to(socle, { z: -1500, y: -80, o: 0, duration: aller }, T0)
    arrivees = []
    poses.forEach((m, i) => {
      const t = T0 + i * (aller + pause)
      arrivees.push(t + aller)
      poses.forEach((n, j) => {
        if (j === i)
          tl.to(
            n,
            {
              x: gros[j].x,
              y: gros[j].y,
              z: 0,
              rx: 0,
              ry: mobile ? 0 : -11,
              rz: 0,
              s: gros[j].s,
              v: 0,
              o: 1,
              c: 0,
              duration: aller,
            },
            t,
          )
        else if (j > i) tl.to(n, { ...attente(j, j - i), c: 0, duration: aller }, t)
        else if (j === i - 1) {
          const { o, ...trajet } = sortie
          tl.to(n, { ...trajet, duration: aller, ease: 'power2.in' }, t)
          // Sur téléphone le module sort par le haut, là où arrive la légende suivante : il s'efface plus tôt.
          tl.to(n, { o, duration: mobile ? aller * 0.42 : aller, ease: 'power2.in' }, t)
        }
      })
      if (!mobile) tl.to(m, { ry: -4, duration: pause, ease: 'none' }, t + aller)
      tl.fromTo(
        legendes[i],
        { opacity: 0, yPercent: mobile ? 0 : -50, y: 60 },
        { opacity: 1, y: 0, duration: aller * 0.6, ease: 'power2.out' },
        t + aller * 0.4,
      )
      tl.to(legendes[i], { opacity: 0, y: -60, duration: aller * 0.45, ease: 'power2.in' }, t + aller + pause)
    })

    // 3. Emboîtement
    const TA = T0 + 5 * (aller + pause)
    const da = 0.32
    finAssemblage = TA + da * 0.86
    tl.to(monde3d, { y: centreFinal, amp: 0.34, duration: da }, TA)
    tl.set(socle, { z: -700, y: 0, rx: 34 }, TA)
    tl.to(socle, { z: 0, rx: 0, o: 1, duration: da, ease: 'power2.out' }, TA)
    tl.to(ecart, { v: 1, duration: da * 0.5 }, TA)
    poses.forEach((m, i) =>
      tl.to(
        m,
        {
          x: place[i].x,
          y: place[i].y,
          z: i === 3 && !mobile ? 34 : 12,
          rx: 0,
          ry: 0,
          rz: 0,
          s: 1,
          v: 0,
          c: coupe(i),
          duration: da * 0.92,
        },
        TA + da * 0.02 * i,
      ),
    )
    poses.forEach((m) => tl.to(m, { o: 1, duration: da * 0.3 }, TA + 0.01))
    tl.fromTo(
      legendes[5],
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.14, ease: 'power2.out' },
      TA + da * 0.7,
    )
    tl.fromTo(reperes, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.08 }, T0 + 0.1)

    raconter(mobile)

    // Netteté : le navigateur dessine un calque 3D à l'échelle 1 puis l'étire, ce qui floute les gros plans.
    // Chaque module est donc mis en page à sa plus grande taille affichée (zoom), et la 3D ne fait que le réduire.
    nettete = mods.map((module, i) => {
      const r = borne(1, 2.1, gros[i].s * k * 1.04)
      module.style.setProperty('zoom', String(r))
      return { r, cx: place[i].x + L / 2, cy: place[i].y + H / 2 }
    })
    echelle = k
    largeur = L
    hauteur = H
    hauteurEcran = vh

    let assemble = false
    const suivre = () => {
      const t = tl.time()
      demos.forEach((demo, i) => {
        const la = t > arrivees[i] - 0.07
        if (la === demo.la) return
        demo.la = la
        demo.t.timeScale(la ? 1 : 3)
        if (la) demo.t.play()
        else demo.t.reverse()
      })
      const la = t >= finAssemblage
      if (la !== assemble) {
        assemble = la
        emboiter(la)
      }
      const i =
        t < T0 ? -1 : t >= TA + da * 0.5 ? 5 : borne(0, 4, Math.floor((t - T0 - aller * 0.45) / (aller + pause)))
      boutons.forEach((bouton, j) =>
        j === i ? bouton.setAttribute('aria-current', 'true') : bouton.removeAttribute('aria-current'),
      )
    }
    tl.eventCallback('onUpdate', suivre)
    defilement = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: () => `+=${piste.offsetTop + 3 * vh}`,
      animation: tl,
      scrub: 0.55,
    })
    boutons.forEach((_, i) => (instants[i] = i < 5 ? arrivees[i] + pause * 0.75 : h0 + 2.97))
    suivre()
    if (!entree) entrer()
  }

  // Arrivée : les modules se posent un à un sur le châssis
  function entrer() {
    entree = { modules: mods.map(() => ({ v: 1 })), plaque: { v: 1 } }
    gsap.to(entree.plaque, { v: 0, duration: 1.5, ease: 'expo.out' })
    entree.modules.forEach((o, i) =>
      gsap.to(o, { v: 0, duration: 1.25, delay: 0.25 + i * 0.11, ease: 'back.out(1.25)' }),
    )
    gsap.from($$('h1 span'), { yPercent: 40, opacity: 0, duration: 1.1, stagger: 0.09, ease: 'expo.out' })
    gsap.from(Array.from($('.ouverture-bas').children), {
      y: 24,
      opacity: 0,
      duration: 1,
      delay: 0.2,
      stagger: 0.09,
      ease: 'expo.out',
    })
  }

  function emboiter(oui: boolean) {
    gsap.killTweensOf(serre)
    if (oui) {
      ;[1, 0, 2, 4, 3].forEach((i, rang) =>
        gsap.to(serre[i], { v: 1, duration: 1.05, delay: rang * 0.075, ease: 'elastic.out(1, .62)' }),
      )
      quotidien?.pause(0)
      demos.forEach(({ t }) => t.timeScale(3))
      const vises = serre
      gsap.delayedCall(1.25, () => {
        if (vie.fini || vises !== serre || serre[0].v < 0.5) return
        demos.forEach(({ t }) => t.progress(1))
        quotidien?.play()
      })
    } else {
      gsap.to(serre, { v: 0, duration: 0.3, ease: 'power2.out' })
      quotidien?.pause(0)
      revoir.classList.remove('la')
    }
  }

  function rendre(instant: number) {
    const cadre = scene.getBoundingClientRect()
    if (!entree || cadre.bottom < 0 || cadre.top > window.innerHeight) return
    const f = arrondi
    const flotte = pointeur.vu ? 0.12 : 0.5
    const cx = pointeur.vx + Math.sin(instant * 0.55) * flotte
    const cy = pointeur.vy + Math.cos(instant * 0.43) * flotte
    pointeur.x += (cx - pointeur.x) * 0.06
    pointeur.y += (cy - pointeur.y) * 0.06
    const W = monde3d
    const P = socle
    const K = f(echelle * W.s)
    const e = entree.plaque.v
    monde.style.transform = `translate3d(${f(W.x)}px,${f(W.y + e * 160)}px,0) rotateX(${f(W.rx - pointeur.y * 6 * W.amp + e * 24)}deg) rotateY(${f(W.ry + pointeur.x * 9 * W.amp)}deg) rotateZ(${f(W.rz)}deg) scale3d(${K},${K},${K})`
    plaque.style.transform = `translate3d(${f(P.x)}px,${f(P.y)}px,${f(P.z)}px) rotateX(${f(P.rx)}deg)`
    plaque.style.opacity = String(f(P.o * (1 - e * 0.6)))
    plaque.style.visibility = P.o < 0.01 ? 'hidden' : 'visible'
    poses.forEach((m, i) => {
      const { style } = mods[i]
      const n = entree?.modules[i].v ?? 0
      const g = ecart.v * (1 - serre[i].v)
      const { r, cx: x0, cy: y0 } = nettete[i]
      const x = (m.x + largeur / 2 + m.gx * g) / r - x0
      const y = (m.y + hauteur / 2 + m.gy * g - n * 60) / r - y0
      style.transform = `translate3d(${f(x)}px,${f(y)}px,${f((m.z + 84 * g + n * 420) / r)}px) rotateX(${f(m.rx)}deg) rotateY(${f(m.ry)}deg) rotateZ(${f(m.rz + n * 8)}deg) scale(${f(m.s / r)})`
      style.opacity = String(f(m.o * borne(0, 1, 1.25 - n * 1.25)))
      style.visibility = m.o < 0.01 ? 'hidden' : 'visible'
      style.clipPath =
        m.c > 0.5 ? (i ? `inset(-40px -40px ${f(m.c)}px -40px)` : `inset(0 0 ${f(m.c)}px 0 round 14px)`) : 'none'
      style.setProperty('--voile', String(f(m.v)))
    })
  }

  // Les petites histoires : état 0 posé ici, une ligne de temps réversible par module, puis la vie de l'écran assemblé
  function raconter(mobile: boolean) {
    const compter = (
      t: gsap.core.Timeline,
      element: HTMLElement,
      de: number,
      a: number,
      a_t: number,
      duree = 0.7,
      ecrire: (n: number) => string = euros,
    ) => {
      const o = { v: de }
      t.to(
        o,
        { v: a, duration: duree, ease: 'power2.out', onUpdate: () => void (element.textContent = ecrire(o.v)) },
        a_t,
      )
    }
    const entier = (n: number) => String(Math.round(n))
    const frappe = $('.frappe')
    const carte = $('.carte-v')
    const dessin = $('[data-n=dessin]')
    const atelier = $('[data-n=atelier]')
    const pose = $('[data-n=pose]')
    const evenement = $('.ev-v')
    const total = $('[data-total]')
    const reste = $('[data-reste]')
    const resteV = $('[data-reste-v]')
    const liste = $('.reglements ul')
    const colonnes = $$('.col')
    const pas = colonnes[1].offsetLeft - colonnes[0].offsetLeft
    const rang = $('.reglements li').offsetHeight
    const vasseur = $('.l-vasseur')
    const haddad = $('.l-haddad')
    const ficheV = $('.f-vasseur')
    const ficheH = $('.f-haddad')
    const evenementB = $('.ev-v b')
    const jauge = $('.jauge i')
    const eAtelier = $('.e-atelier')
    const ePose = $('.e-pose')
    const avant = $('.bt-avant')
    const apres = $('.bt-apres')
    const neuf = $('.r-neuf')
    const vides = $$('.reglements .puce.vide')
    const liens = $$('.reglements li:not(.r-neuf) .puce.b')
    const autres = $$('.liste-clients li:not(.l-vasseur)')

    // État 0
    frappe.textContent = ''
    dessin.textContent = '2'
    atelier.textContent = '1'
    pose.textContent = '1'
    total.textContent = euros(13220)
    reste.textContent = euros(27940)
    resteV.textContent = euros(5040)
    // Sur mobile, la fiche trouvée part du bas et remonte en tête de liste
    const rangC = vasseur.offsetHeight
    gsap.set(vasseur, { '--choisi': 0, y: mobile ? 4 * rangC : 0 })
    gsap.set(autres, { opacity: 1, y: mobile ? -rangC : 0 })
    gsap.set(haddad, { '--choisi': 1 })
    gsap.set(ficheV, { opacity: 0, y: 14 })
    gsap.set(ficheH, { opacity: 1, y: 0 })
    gsap.set(carte, { x: -2 * pas, y: 0, rotation: 0, scale: 1 })
    gsap.set(evenement, {
      opacity: 0,
      x: mobile ? -30 : -70,
      y: mobile ? 40 : 90,
      rotation: -9,
      scale: 1.25,
      backgroundColor: '#fff',
      color: '#40464f',
      boxShadow: '0 0 0 1.5px #1f4bff',
    })
    gsap.set(evenementB, { color: '#0c0e13' })
    gsap.set(jauge, { scaleY: 1 / 3 })
    gsap.set([eAtelier, ePose], { '--e': 0 })
    etape('.e-atelier', textes.aVenir, false)
    etape('.e-pose', textes.aVenir, false)
    gsap.set(avant, { opacity: 1 })
    gsap.set(apres, { opacity: 0, scale: 0.9 })
    gsap.set(liste, { y: -rang })
    gsap.set(neuf, { opacity: 0 })
    gsap.set(vides, { opacity: 1, scale: 1 })
    gsap.set(liens, { opacity: 0, x: 26 })
    gsap.set(curseur, { opacity: 0 })
    revoir.classList.remove('la')

    const t1 = gsap.timeline({ paused: true })
    const mot = { n: 0 }
    const taper = () => void (frappe.textContent = 'Vass'.slice(0, Math.round(mot.n)))
    t1.to(mot, { n: 4, duration: 0.55, ease: 'none', onUpdate: taper }, 0.15)
    if (mobile)
      t1.to(autres, { opacity: 0, duration: 0.25 }, 0.5)
        .to(haddad, { '--choisi': 0, duration: 0.2 }, 0.5)
        .to(vasseur, { y: 0, '--choisi': 1, duration: 0.6, ease: 'power3.inOut' }, 0.6)
        .set(autres, { y: 0 }, 1.2)
        .to(autres, { opacity: 0.25, duration: 0.4, stagger: 0.04 }, 1.2)
        .to(autres, { opacity: 1, duration: 0.4 }, 2.2)
    else
      t1.to(autres, { opacity: 0.22, duration: 0.3, stagger: 0.03 }, 0.5)
        .to(haddad, { '--choisi': 0, duration: 0.3 }, 0.5)
        .to(vasseur, { '--choisi': 1, duration: 0.3 }, 0.75)
        .to(ficheH, { opacity: 0, y: -14, duration: 0.25 }, 0.8)
        .to(ficheV, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, 0.95)
        .from($$('.f-vasseur dl div'), { opacity: 0, x: 18, duration: 0.45, stagger: 0.07, ease: 'power3.out' }, 1)
        .to(autres, { opacity: 1, duration: 0.5 }, 2.2)
    t1.to(mot, { n: 0, duration: 0.25, ease: 'none', onUpdate: taper }, 2.2)

    const glisser = (t: gsap.core.Timeline, x: number, a: number) =>
      t
        .to(carte, { scale: 1.06, rotation: 2.5, y: -8, duration: 0.25, ease: 'power2.out' }, a)
        .to(carte, { x, duration: 0.65, ease: 'power3.inOut' }, a + 0.15)
        .to(carte, { scale: 1, rotation: 0, y: 0, duration: 0.5, ease: 'back.out(2)' }, a + 0.68)
    const t2 = gsap.timeline({ paused: true })
    glisser(t2, -pas, 0.3)
    compter(t2, dessin, 2, 1, 0.6, 0.2, entier)
    compter(t2, atelier, 1, 2, 0.95, 0.2, entier)

    const t3 = gsap.timeline({ paused: true })
    t3.to(evenement, { opacity: 1, duration: 0.2 }, 0.2)
      .to(evenement, { x: 0, duration: 0.8, ease: 'power3.inOut' }, 0.35)
      .to(evenement, { y: 0, duration: 0.8, ease: 'power2.inOut' }, 0.35)
      .to(evenement, { rotation: 0, scale: 1, duration: 0.6, ease: 'back.out(2)' }, 0.95)

    const t4 = gsap.timeline({ paused: true })
    t4.to(jauge, { scaleY: 2 / 3, duration: 0.7, ease: 'power2.inOut' }, 0.3).to(
      eAtelier,
      {
        '--e': 1,
        duration: 0.25,
        onStart: () => etape('.e-atelier', textes.enCours, true),
        onReverseComplete: () => etape('.e-atelier', textes.aVenir, false),
      },
      0.85,
    )

    const t5 = gsap.timeline({ paused: true })
    t5.to(vides, { opacity: 0, scale: 0.8, duration: 0.25, stagger: 0.22 }, 0.35).to(
      liens,
      { opacity: 1, x: 0, duration: 0.55, stagger: 0.22, ease: 'back.out(1.8)' },
      0.42,
    )
    if (mobile)
      t5.from(
        $$('.reglements li:not(.r-neuf)'),
        { opacity: 0, x: 20, duration: 0.45, stagger: 0.14, ease: 'power3.out' },
        0.2,
      )
    demos = [t1, t2, t3, t4, t5].map((t) => ({ t, la: false }))

    // La vie de l'écran assemblé
    const position = (depart: HTMLElement, dx: number, dy: number) => {
      let x = dx
      let y = dy
      let element: HTMLElement | null = depart
      while (element && element !== monde) {
        x += element.offsetLeft
        y += element.offsetTop
        element = element.offsetParent as HTMLElement | null
      }
      return { x, y }
    }
    const c = position(carte, carte.offsetWidth * 0.6, carte.offsetHeight * 0.5)
    const jour = gsap.timeline({ paused: true, onComplete: () => revoir.classList.add('la') })
    quotidien = jour
    jour
      .set(curseur, { x: c.x - pas + 60, y: c.y + 120, z: 40 }, 0)
      .to(curseur, { opacity: 1, duration: 0.2 }, 0.05)
      .to(curseur, { x: c.x - pas, y: c.y, duration: 0.6, ease: 'power3.out' }, 0.05)
      .to(curseur, { scale: 0.85, duration: 0.12, yoyo: true, repeat: 1 }, 0.62)
    glisser(jour, 0, 0.7)
    jour
      .to(curseur, { x: c.x, duration: 0.65, ease: 'power3.inOut' }, 0.85)
      .to(curseur, { x: c.x + 50, y: c.y + 70, opacity: 0, duration: 0.5, ease: 'power2.in' }, 1.6)
    compter(jour, atelier, 2, 1, 1, 0.2, entier)
    compter(jour, pose, 1, 2, 1.35, 0.2, entier)
    // Le planning confirme la pose, l'espace client suit
    jour
      .to(evenement, { backgroundColor: '#1f4bff', color: '#fff', scale: 1.1, duration: 0.25 }, 1.55)
      .to(evenementB, { color: '#fff', duration: 0.25 }, 1.55)
      .to(evenement, { scale: 1, duration: 0.5, ease: 'back.out(3)' }, 1.8)
    const suite = mobile ? 2.6 : 1.9
    if (mobile) jour.to(poses[3], { c: 0, y: '-=150', z: 60, duration: 0.7, ease: 'power3.out' }, 2)
    jour.to(jauge, { scaleY: 1, duration: 0.6, ease: 'power2.inOut' }, suite).to(
      ePose,
      {
        '--e': 1,
        duration: 0.25,
        onStart: () => {
          etape('.e-atelier', textes.termine, true)
          etape('.e-pose', textes.datePose, true)
        },
      },
      suite + 0.5,
    )
    // Le client règle, le paiement rejoint le dossier
    const p = suite + 1.5
    jour
      .to(avant, { scale: 0.94, duration: 0.12, yoyo: true, repeat: 1 }, p)
      .to(avant, { opacity: 0, duration: 0.2 }, p + 0.28)
      .to(apres, { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(2)' }, p + 0.28)
    const q = p + (mobile ? 1.5 : 0.7)
    if (mobile) jour.to(poses[3], { c: 164, y: '+=150', z: 12, duration: 0.7, ease: 'power3.inOut' }, p + 1.1)
    jour
      .to(liste, { y: 0, duration: 0.6, ease: 'power3.inOut' }, q)
      .to(neuf, { opacity: 1, duration: 0.4 }, q + 0.3)
      .from($('.r-neuf .puce'), { x: 24, opacity: 0, duration: 0.5, ease: 'back.out(1.8)' }, q + 0.6)
    compter(jour, total, 13220, 15740, q + 0.4, 0.9)
    compter(jour, reste, 27940, 25420, q + 0.6, 0.9)
    compter(jour, resteV, 5040, 2520, q + 0.6, 0.9)
    jour.to({}, { duration: 0.8 })
  }

  return () => {
    vie.finir()
    gsap.ticker.remove(rendre)
    defilement?.kill()
    temps?.kill()
    quotidien?.kill()
    demos.forEach(({ t }) => t.kill())
    reperes.replaceChildren()
    section.classList.remove('anim')
  }
}
