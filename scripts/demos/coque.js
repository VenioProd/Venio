// Barre Venio autour d'une plateforme de démonstration : transmet la face demandée (#/, #/client, #/gestion) et garde l'adresse à jour.
{
  const cadre = document.querySelector('iframe')
  let langue = 'fr'
  try {
    langue = localStorage.getItem('venio-lang') === 'en' ? 'en' : 'fr'
  } catch {
    /* stockage fermé : français */
  }
  if (langue === 'en') {
    document.documentElement.lang = 'en'
    for (const e of document.querySelectorAll('[data-en]')) e.textContent = e.dataset.en
    cadre.title = cadre.dataset.titreEn
  }
  const face = () => (location.hash.startsWith('#/') ? location.hash : '#/')
  cadre.src = cadre.dataset.src + face()
  cadre.addEventListener('load', () => {
    const w = cadre.contentWindow
    const suivre = () => {
      if (w.location.hash !== location.hash) history.replaceState(null, '', w.location.hash || '#/')
    }
    if (w.document.title) document.title = w.document.title
    w.addEventListener('hashchange', suivre)
    w.focus()
  })
  addEventListener('hashchange', () => {
    const w = cadre.contentWindow
    if (w.location.hash !== face()) w.location.replace(cadre.dataset.src + face())
  })
}
