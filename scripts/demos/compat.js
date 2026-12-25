// Fonctions employées par les démonstrations et absentes des navigateurs les plus anciens que le site prend en charge.
const ajouter = (cible, nom, value) => {
  if (!cible[nom]) Object.defineProperty(cible, nom, { value, writable: true, configurable: true })
}

// Les états des démonstrations sont des données simples, déjà enregistrées en JSON.
ajouter(globalThis, 'structuredClone', (valeur) => (valeur === undefined ? valeur : JSON.parse(JSON.stringify(valeur))))

function at(rang) {
  const n = Math.trunc(rang) || 0
  const i = n < 0 ? this.length + n : n
  return i < 0 ? undefined : this[i]
}
const TypedArray = Object.getPrototypeOf(Int8Array)
for (const type of [Array, String, TypedArray]) ajouter(type.prototype, 'at', at)

ajouter(Array.prototype, 'findLast', function (test, contexte) {
  for (let i = this.length - 1; i >= 0; i--) if (test.call(contexte, this[i], i, this)) return this[i]
})
ajouter(Array.prototype, 'findLastIndex', function (test, contexte) {
  for (let i = this.length - 1; i >= 0; i--) if (test.call(contexte, this[i], i, this)) return i
  return -1
})
ajouter(Object, 'hasOwn', (objet, cle) => Object.prototype.hasOwnProperty.call(objet, cle))

// <dialog> est inconnu de Safari 14 et de Firefox 78 : une fenêtre simple, au-dessus de la page, qu'Échap ferme.
if (!('showModal' in document.createElement('dialog'))) {
  const style = document.createElement('style')
  style.textContent =
    'dialog{display:none}dialog[open]{display:block;position:fixed;top:0;right:0;bottom:0;left:0;margin:auto;height:fit-content;height:-moz-fit-content;max-height:100vh;overflow:auto;z-index:9999;color:#111;background:#fff;box-shadow:0 0 0 100vmax rgba(0,0,0,.45)}'
  document.head.prepend(style)
  const prototype = Object.getPrototypeOf(document.createElement('dialog'))
  Object.defineProperty(prototype, 'open', {
    configurable: true,
    get() {
      return this.hasAttribute('open')
    },
  })
  ajouter(prototype, 'showModal', function () {
    this.setAttribute('open', '')
  })
  ajouter(prototype, 'close', function () {
    this.removeAttribute('open')
  })
  addEventListener('keydown', (e) => {
    const fenetre = e.key === 'Escape' && [...document.querySelectorAll('dialog[open]')].pop()
    if (!fenetre) return
    // Preact garde la majuscule d'un événement que le navigateur ne connaît pas.
    const annule = ['cancel', 'Cancel'].map((nom) => !fenetre.dispatchEvent(new Event(nom, { cancelable: true })))
    if (!annule.includes(true)) fenetre.close()
  })
}

// Rectangle arrondi d'un dessin : absent avant Safari 16, Chrome 99 et Firefox 112.
ajouter(CanvasRenderingContext2D.prototype, 'roundRect', function (x, y, l, h, rayon = 0) {
  const r = Math.min(Number(rayon) || 0, Math.abs(l) / 2, Math.abs(h) / 2)
  this.moveTo(x + r, y)
  this.arcTo(x + l, y, x + l, y + h, r)
  this.arcTo(x + l, y + h, x, y + h, r)
  this.arcTo(x, y + h, x, y, r)
  this.arcTo(x, y, x + l, y, r)
  this.closePath()
})
