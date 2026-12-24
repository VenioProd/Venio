import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

// Ce module peut effacer des données du navigateur, qui servent aussi à l'espace client et à l'administration.
const poser = Storage.prototype.setItem
const cle = (dossier: string) => `venio-demo-${dossier}`
const journal = () => JSON.parse(localStorage.getItem('venio-demos-ouvertes') ?? '{}')
const ouvrir = async (dossier: string) => {
  Storage.prototype.setItem = poser
  vi.resetModules()
  vi.stubGlobal('DEMO', dossier)
  vi.setSystemTime(Date.now() + 1000)
  // @ts-expect-error module sans types, assemblé hors de l'application
  await import('../../scripts/demos/memoire.js')
}
const remplir = async (dossier: string, taille: number, lettre = 'a') => {
  await ouvrir(dossier)
  localStorage.setItem(cle(dossier), lettre.repeat(taille))
}

describe('mémoire partagée des démonstrations', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] })
    localStorage.clear()
    localStorage.setItem('venio-lang', 'fr')
    localStorage.setItem('brouillon-prive', 'x'.repeat(500_000))
  })
  afterEach(() => {
    Storage.prototype.setItem = poser
    vi.useRealTimers()
    vi.unstubAllGlobals()
    localStorage.clear()
  })

  it('libère la moins récemment ouverte et jamais une clé étrangère', async () => {
    await remplir('01-avocats', 1_200_000)
    await remplir('02-photographe', 1_200_000)
    await ouvrir('01-avocats') // rouverte sans rien modifier
    await remplir('04-orthodontiste', 1_200_000)
    expect(localStorage.getItem(cle('02-photographe'))).toBeNull()
    expect(localStorage.getItem(cle('01-avocats'))).toHaveLength(1_200_000)
    expect(localStorage.getItem('brouillon-prive')).toHaveLength(500_000)
    expect(localStorage.getItem('venio-lang')).toBe('fr')
    expect(Object.keys(journal()).sort()).toEqual([cle('01-avocats'), cle('04-orthodontiste')])
  })

  it('compte deux octets par caractère hors latin, comme Safari', async () => {
    await remplir('01-avocats', 800_000, '’')
    await remplir('02-photographe', 800_000, '’')
    expect(localStorage.getItem(cle('01-avocats'))).toBeNull()
  })

  it('ne confond pas architecte et architecte-interieur', async () => {
    await remplir('11-architecte-interieur', 2_000_000)
    await remplir('03-architecte', 2_000_000)
    expect(localStorage.getItem(cle('11-architecte-interieur'))).toBeNull()
  })

  it('garde ses propres clés secondaires', async () => {
    await ouvrir('08-vigneron')
    localStorage.setItem(`${cle('08-vigneron')}-visite`, 'vu')
    localStorage.setItem(cle('08-vigneron'), 'a'.repeat(3_500_000))
    expect(localStorage.getItem(`${cle('08-vigneron')}-visite`)).toBe('vu')
  })

  it('laisse passer les écritures des autres et le sessionStorage', async () => {
    await ouvrir('01-avocats')
    localStorage.setItem('brouillon-prive', 'autre')
    sessionStorage.setItem('venio-demo-09-coach-sportif-qui', 'lea')
    expect(localStorage.getItem('brouillon-prive')).toBe('autre')
    expect(sessionStorage.getItem('venio-demo-09-coach-sportif-qui')).toBe('lea')
    expect(journal()).toEqual({})
  })

  it('cache une libération à l’onglet ouvert, mais pas une remise à zéro', async () => {
    await remplir('01-avocats', 10)
    const recu = vi.fn()
    window.addEventListener('storage', recu)
    const signaler = () =>
      window.dispatchEvent(new StorageEvent('storage', { key: cle('01-avocats'), newValue: null, oldValue: 'a' }))
    signaler()
    expect(recu).toHaveBeenCalledTimes(1)
    localStorage.setItem('venio-demos-ouvertes', '{}')
    signaler()
    expect(recu).toHaveBeenCalledTimes(1)
    window.removeEventListener('storage', recu)
  })
})
