import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { formatDocumentTitle, useDocumentTitle } from './useDocumentTitle'

function Shell({ title, children }: { title: string; children?: React.ReactNode }) {
  useDocumentTitle(title, 0)
  return <>{children}</>
}

function Page({ title }: { title: string | null }) {
  useDocumentTitle(title)
  return null
}

describe('useDocumentTitle', () => {
  it('suffixe la marque sans la doubler', () => {
    expect(formatDocumentTitle('Pipeline')).toBe('Pipeline | Venio')
    expect(formatDocumentTitle('Pipeline · Venio')).toBe('Pipeline | Venio')
  })

  it('la page l’emporte sur le shell, même montée avant lui, et le titre revient au démontage', () => {
    document.title = 'Accueil statique'
    const { rerender, unmount } = render(
      <Shell title="CRM">
        <Page title="Acme" />
      </Shell>,
    )
    expect(document.title).toBe('Acme | Venio')

    rerender(
      <Shell title="CRM">
        <Page title={null} />
      </Shell>,
    )
    expect(document.title).toBe('CRM | Venio')

    rerender(<Shell title="Comptabilité" />)
    expect(document.title).toBe('Comptabilité | Venio')

    unmount()
    expect(document.title).toBe('Accueil statique')
  })
})
