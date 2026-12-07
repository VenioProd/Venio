import { render, screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import frCrm from '../fr/crm'

// Découpage des dictionnaires (audit perf F1). src/test/setup.ts enregistre tout pour les autres tests :
// on repart ici d'un registre neuf (vi.resetModules) pour observer ce qu'une page charge réellement.

vi.mock('../../lib/api', () => ({ apiFetch: vi.fn().mockResolvedValue({}) }))

const [crmKey] = Object.keys(frCrm) as (keyof typeof frCrm)[]

async function freshModules() {
  vi.resetModules()
  const i18n = await import('../index')
  const { I18nProvider, useI18n } = await import('../../context/I18nContext')
  const { AuthContext } = await import('../../context/AuthContext')
  return { i18n, I18nProvider, useI18n, AuthContext }
}

beforeEach(() => {
  localStorage.clear()
})

describe('registre des dictionnaires', () => {
  it('ne contient d’emblée que le public français', async () => {
    const { i18n } = await freshModules()
    expect(i18n.isLocaleReady('fr', false)).toBe(true)
    expect(i18n.isLocaleReady('fr', true)).toBe(false)
    expect(i18n.isLocaleReady('en', false)).toBe(false)
    expect(i18n.translate(crmKey)).toBe(crmKey)
  })

  it('charge les dictionnaires privés de la seule langue demandée', async () => {
    const { i18n } = await freshModules()
    await i18n.loadMessages('fr', true)
    expect(i18n.isLocaleReady('fr', true)).toBe(true)
    expect(i18n.isLazyLoaded('en')).toBe(false)
    expect(i18n.isLocaleReady('en', false)).toBe(false)
    expect(i18n.translate(crmKey)).toBe(frCrm[crmKey])
  })

  it('charge l’anglais public à la demande, sans le privé', async () => {
    const { i18n } = await freshModules()
    await i18n.loadMessages('en', false)
    expect(i18n.translate('nav.home', undefined, 'en')).toBe('Home')
    expect(i18n.isLazyLoaded('en')).toBe(false)
  })
})

describe('I18nProvider', () => {
  async function renderAt(pathname: string, user: Record<string, unknown> | null = null) {
    const modules = await freshModules()
    const { I18nProvider, useI18n, AuthContext } = modules
    function Probe() {
      const { t } = useI18n()
      return (
        <p data-testid="probe">
          {t('nav.home')} | {t(crmKey)}
        </p>
      )
    }
    render(
      <AuthContext.Provider value={{ user, loading: false } as never}>
        <I18nProvider pathname={pathname}>
          <Probe />
        </I18nProvider>
      </AuthContext.Provider>,
    )
    return modules
  }

  it('site public, visiteur anonyme : rendu immédiat, aucun dictionnaire privé téléchargé', async () => {
    const { i18n } = await renderAt('/')
    expect(screen.getByTestId('probe').textContent).toBe(`Accueil | ${crmKey}`)
    await new Promise((resolve) => setTimeout(resolve, 20))
    expect(i18n.isLazyLoaded('fr')).toBe(false)
    expect(i18n.isLazyLoaded('en')).toBe(false)
  })

  it('espace privé : rendu retenu jusqu’au dictionnaire privé de la langue active, et seulement lui', async () => {
    const { i18n } = await renderAt('/admin/crm')
    expect(screen.queryByTestId('probe')).toBeNull()
    await waitFor(() => expect(screen.getByTestId('probe').textContent).toBe(`Accueil | ${frCrm[crmKey]}`))
    expect(i18n.isLazyLoaded('en')).toBe(false)
  })

  it('compte connecté sur le site public : dictionnaire privé chargé sans retenir le rendu', async () => {
    const { i18n } = await renderAt('/', { _id: 'u1', role: 'ADMIN' })
    expect(screen.getByTestId('probe')).toBeInTheDocument()
    await waitFor(() => expect(i18n.isLazyLoaded('fr')).toBe(true))
    await waitFor(() => expect(screen.getByTestId('probe').textContent).toBe(`Accueil | ${frCrm[crmKey]}`))
  })

  it('langue anglaise mémorisée : attend l’anglais public, sans le privé', async () => {
    localStorage.setItem('venio-lang', 'en')
    const { i18n } = await renderAt('/')
    await waitFor(() => expect(screen.getByTestId('probe').textContent).toBe(`Home | ${crmKey}`))
    expect(i18n.isLazyLoaded('en')).toBe(false)
  })
})
