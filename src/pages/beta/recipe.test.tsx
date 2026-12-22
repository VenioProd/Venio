import { describe, it, expect } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { featureOf, personalStatus } from './recipe'
import { useRecipe } from './useRecipe'

const items = Array.from({ length: 1450 }, (_, i) => ({
  _id: String(i),
  identifier: 'BETA-' + (i + 1),
  title: '[' + (i < 1400 ? 'CRM' : 'RH-ABS') + '-' + (i + 1) + '] Éditer',
  description: 'Profil : Démo.',
  summaryStatus: i < 1422 ? 'OK' : i < 1443 ? 'BLOCKED' : i === 1443 ? 'KO' : 'NOT_TESTED',
}))
function List({ focusId }: { focusId?: string }) {
  const { controls, rows } = useRecipe(items, { focusId })
  return (
    <>
      {controls}
      {rows.map((s) => (
        <p key={s._id}>{s.identifier}</p>
      ))}
    </>
  )
}
describe('Recette', () => {
  it('classe les codes et les modules explicites sans lire les comptes', () => {
    expect(featureOf(items[1449])).toBe('RH-ABS')
    expect(featureOf({ ...items[0], description: 'Module : Ventes. Profil : X.' })).toBe('Ventes')
    expect(featureOf({ title: 'Nouvelle démarche', description: 'Compte : Démo.' })).toBe('')
  })
  it('distingue verdict individuel et campagne', () => {
    expect(personalStatus()).toBe('NOT_TESTED')
    expect(personalStatus({ status: 'FIXED', verdict: 'BROKEN' })).toBe('TO_RETEST')
    expect(personalStatus({ status: 'REJECTED', verdict: 'BLOCKED' })).toBe('NOT_TESTED')
    expect(personalStatus({ status: 'OPEN', verdict: 'BLOCKED' })).toBe('BLOCKED')
  })
  it('isole les 28 risques puis pagine et recherche dans toute la campagne', () => {
    render(<List />)
    expect(screen.getAllByText(/^BETA-/)).toHaveLength(25)
    fireEvent.click(screen.getByRole('button', { name: /À traiter/ }))
    expect(screen.getByText('28 sur 1 450 démarches')).toBeInTheDocument()
    fireEvent.click(screen.getByLabelText('Page suivante'))
    expect(screen.getAllByText(/^BETA-/)).toHaveLength(3)
    fireEvent.change(screen.getByLabelText('Tous les verdicts'), { target: { value: 'KO' } })
    expect(screen.getByText('BETA-1444')).toBeInTheDocument()
    fireEvent.click(screen.getByText('Réinitialiser'))
    fireEvent.change(screen.getByLabelText('Toutes les fonctionnalités'), { target: { value: ':RH-ABS' } })
    expect(screen.getByText('50 sur 1 450 démarches')).toBeInTheDocument()
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'editer beta-1450' } })
    expect(screen.getAllByText(/^BETA-/)).toHaveLength(1)
  })
  it('suit la reprise hors de la première page et permet de naviguer ensuite', () => {
    const view = render(<List />)
    view.rerender(<List focusId="1449" />)
    expect(screen.getByText('BETA-1450')).toBeInTheDocument()
    fireEvent.click(screen.getByLabelText('Page précédente'))
    expect(screen.queryByText('BETA-1450')).toBeNull()
  })
})
it('ne compte plus une démarche archivée après ouverture du groupe', () => {
  function Selection({ remaining }: { remaining: number }) {
    const { controls } = useRecipe(items.slice(0, remaining), {
      initialSelection: { label: 'Groupe', ids: new Set(['BETA-1', 'BETA-2']) },
    })
    return controls
  }
  const list = render(<Selection remaining={3} />)
  expect(screen.getByText('2 sur 2 démarches')).toBeTruthy()
  list.rerender(<Selection remaining={1} />)
  expect(screen.getByText('1 sur 1 démarche')).toBeTruthy()
  expect(screen.getByText('Groupe').parentElement).toHaveTextContent('Groupe · 1')
})
