import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { focusPageStart } from './routeFocus'

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
  document.body.innerHTML = ''
})

describe('focusPageStart', () => {
  it('place le focus sur le h1 du main, même s’il arrive après la navigation (page chargée à la demande)', () => {
    document.body.innerHTML = '<nav><a href="/a">Lien</a></nav><main id="contenu" tabindex="-1"></main>'
    const link = document.querySelector('a')!
    link.focus()
    focusPageStart()
    vi.advanceTimersByTime(120)
    document.querySelector('main')!.innerHTML = '<h1>Réalisations</h1>'
    vi.advanceTimersByTime(60)
    const heading = document.querySelector('h1')!
    expect(heading).toHaveFocus()
    expect(heading).toHaveAttribute('tabindex', '-1')
  })

  it('se rabat sur le main quand la page n’a pas de h1', () => {
    document.body.innerHTML = '<main id="contenu" tabindex="-1"><p>Contenu</p></main>'
    focusPageStart()
    vi.advanceTimersByTime(3000)
    expect(document.querySelector('main')).toHaveFocus()
  })

  it('ne vole pas le focus d’un champ déjà focalisé par la page, ni celui d’une modale', () => {
    document.body.innerHTML = '<main><h1>Connexion</h1><input aria-label="E-mail" /></main>'
    const input = document.querySelector('input')!
    input.focus()
    focusPageStart()
    vi.advanceTimersByTime(10)
    expect(input).toHaveFocus()

    document.body.innerHTML = '<main><h1>Page</h1></main><div role="dialog"><button>OK</button></div>'
    const button = document.querySelector('button')!
    button.focus()
    focusPageStart()
    vi.advanceTimersByTime(10)
    expect(button).toHaveFocus()
  })

  it('s’annule si une autre navigation survient', () => {
    document.body.innerHTML = '<main></main>'
    const cancel = focusPageStart()
    cancel()
    document.querySelector('main')!.innerHTML = '<h1>Trop tard</h1>'
    vi.advanceTimersByTime(3000)
    expect(document.querySelector('h1')).not.toHaveFocus()
  })
})
