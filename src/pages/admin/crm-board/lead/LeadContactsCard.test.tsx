import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import type { Lead } from '../../../../types/crm.types'
import { withCrmProject } from '../../../../lib/crmProject'
import LeadContactsCard from './LeadContactsCard'

afterEach(cleanup)

const lead: Lead = {
  _id: 'l1',
  company: 'Galerie Nord',
  status: 'LEAD',
  contactName: 'Accueil',
  contactRole: 'Standard',
  contactPhone: '+33612345678',
  contactEmail: '',
  contacts: [{ _id: 'c1', name: 'Claire Martin', role: 'Directrice', email: 'claire@nord.test', phone: '' }],
} as Lead

it('rend un interlocuteur principal et enregistre l’échange en une fois', async () => {
  const onUpdateLead = vi.fn().mockResolvedValue(undefined)
  const view = render(<LeadContactsCard lead={lead} canManageCrm onUpdateLead={onUpdateLead} />)
  const save = screen.getByRole('button', { name: 'Enregistrer les interlocuteurs' })
  expect(save).toBeDisabled()
  fireEvent.click(screen.getByRole('button', { name: 'Rendre principal' }))
  const primary = screen.getByRole('group', { name: 'Contact principal' })
  expect(within(primary).getByLabelText('Nom')).toHaveValue('Claire Martin')
  fireEvent.click(save)
  expect(onUpdateLead).toHaveBeenCalledWith('l1', {
    contactName: 'Claire Martin',
    contactRole: 'Directrice',
    contactPhone: '',
    contactEmail: 'claire@nord.test',
    contacts: [{ name: 'Accueil', role: 'Standard', phone: '+33612345678', email: '' }],
  })
  // Pas de succès annoncé tant que la fiche relue ne porte pas les valeurs (une erreur serveur est avalée plus haut).
  await Promise.resolve()
  expect(screen.queryByRole('status')).toBeNull()
  // Un nouvel objet `lead` identique ne réinitialise pas une saisie en cours.
  fireEvent.change(within(primary).getByLabelText('Fonction'), { target: { value: 'Directrice générale' } })
  view.rerender(<LeadContactsCard lead={{ ...lead }} canManageCrm onUpdateLead={onUpdateLead} />)
  expect(within(primary).getByLabelText('Fonction')).toHaveValue('Directrice générale')
  view.rerender(
    <LeadContactsCard
      lead={{
        ...lead,
        contactName: 'Claire Martin',
        contactRole: 'Directrice',
        contactPhone: '',
        contactEmail: 'claire@nord.test',
        contacts: [{ _id: 'c2', name: 'Accueil', role: 'Standard', phone: '+33612345678', email: '' }],
      }}
      canManageCrm
      onUpdateLead={onUpdateLead}
    />,
  )
  expect(screen.getByRole('status')).toHaveTextContent('Interlocuteurs enregistrés.')
})

it('ajoute un interlocuteur et ignore les lignes vides', () => {
  const onUpdateLead = vi.fn().mockResolvedValue(undefined)
  render(<LeadContactsCard lead={{ ...lead, contacts: [] }} canManageCrm onUpdateLead={onUpdateLead} />)
  fireEvent.click(screen.getByRole('button', { name: 'Ajouter un interlocuteur' }))
  fireEvent.click(screen.getByRole('button', { name: 'Ajouter un interlocuteur' }))
  const first = screen.getByRole('group', { name: 'Autres interlocuteurs 1' })
  fireEvent.change(within(first).getByLabelText('Nom'), { target: { value: ' Paul ' } })
  fireEvent.click(screen.getByRole('button', { name: 'Enregistrer les interlocuteurs' }))
  expect(onUpdateLead.mock.calls[0]![1].contacts).toEqual([{ name: 'Paul', role: '', phone: '', email: '' }])
})

it('lecture seule sans droit de gestion du CRM', () => {
  render(<LeadContactsCard lead={lead} canManageCrm={false} onUpdateLead={vi.fn()} />)
  expect(screen.queryByRole('button', { name: 'Enregistrer les interlocuteurs' })).toBeNull()
  expect(within(screen.getByRole('group', { name: 'Contact principal' })).getByLabelText('Nom')).toBeDisabled()
})

it('withCrmProject ajoute le projet sans écraser celui de l’adresse', () => {
  expect(withCrmProject('/admin/crm/suivre/pipeline', 'ARTOSERA')).toBe('/admin/crm/suivre/pipeline?project=ARTOSERA')
  expect(withCrmProject('/admin/crm/x?section=a#b', 'ARROW')).toBe('/admin/crm/x?section=a&project=ARROW#b')
  expect(withCrmProject('/admin/crm/x?project=VENIO', 'ARROW')).toBe('/admin/crm/x?project=VENIO')
  expect(withCrmProject('/admin/crm/x', '')).toBe('/admin/crm/x')
  expect(withCrmProject('/admin/crm/x', 'VIGNO')).toBe('/admin/crm/x')
})
