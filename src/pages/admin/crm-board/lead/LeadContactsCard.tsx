import { useState } from 'react'
import { CrmPanelCard } from '../../../../components/admin/crm-ui'
import { useI18n } from '../../../../context/I18nContext'
import type { Lead, LeadContact } from '../../../../types/crm.types'

type Row = Omit<LeadContact, '_id'>
const EMPTY: Row = { name: '', role: '', phone: '', email: '' }
const MAX_CONTACTS = 20

const plain = (contact: Partial<LeadContact>): Row => ({
  name: contact.name ?? '',
  role: contact.role ?? '',
  phone: contact.phone ?? '',
  email: contact.email ?? '',
})
const filled = (row: Row) => Boolean(row.name.trim() || row.email.trim() || row.phone.trim())
const trimmed = (row: Row): Row => ({
  name: row.name.trim(),
  role: row.role.trim(),
  phone: row.phone.trim(),
  email: row.email.trim(),
})

interface Props {
  lead: Lead
  canManageCrm: boolean
  onUpdateLead: (leadId: string, patch: Record<string, unknown>) => Promise<void>
}

/**
 * Interlocuteurs de la fiche : le contact principal (celui que la file compose et que les e-mails visent)
 * et les autres personnes de la structure. « Rendre principal » échange les deux ; tout s'enregistre d'un coup.
 */
export default function LeadContactsCard({ lead, canManageCrm, onUpdateLead }: Props) {
  const { t } = useI18n()
  const initial = () => ({
    primary: plain({
      name: lead.contactName,
      role: lead.contactRole,
      phone: lead.contactPhone,
      email: lead.contactEmail,
    }),
    others: (lead.contacts ?? []).map(plain),
  })
  // Signature de ce que la fiche porte : le formulaire ne repart de la fiche que si elle change vraiment
  // (autre fiche, enregistrement, résultat d'appel), pas à chaque nouvel objet `lead`.
  const signature = `${lead._id}|${JSON.stringify(initial())}`
  const [state, setState] = useState(initial)
  const [shownFor, setShownFor] = useState(signature)
  const [busy, setBusy] = useState(false)
  // Ce qui a été envoyé : le message de succès ne s'affiche qu'une fois la fiche relue avec ces valeurs.
  const [sent, setSent] = useState<string | null>(null)
  const [message, setMessage] = useState('')
  // Pendant l'envoi, la fiche peut porter des valeurs optimistes : on attend la réponse avant de conclure.
  if (shownFor !== signature && !busy) {
    setShownFor(signature)
    if (sent && sent !== signature) {
      // Enregistrement refusé (la fiche est revenue à son état) : le brouillon reste à l'écran.
      setSent(null)
    } else {
      setState(initial())
      setMessage(sent === signature ? t('crmContacts.saved') : '')
      setSent(null)
    }
  }
  const dirty = JSON.stringify(state) !== JSON.stringify(initial())

  const setPrimary = (change: Partial<Row>) => setState((s) => ({ ...s, primary: { ...s.primary, ...change } }))
  const setOther = (index: number, change: Partial<Row>) =>
    setState((s) => ({ ...s, others: s.others.map((row, i) => (i === index ? { ...row, ...change } : row)) }))
  const promote = (index: number) =>
    setState((s) => ({
      primary: s.others[index]!,
      others: [...(filled(s.primary) ? [s.primary] : []), ...s.others.filter((_, i) => i !== index)],
    }))

  const save = async () => {
    setBusy(true)
    setMessage('')
    try {
      const primary = trimmed(state.primary)
      const others = state.others.filter(filled).map(trimmed)
      setSent(`${lead._id}|${JSON.stringify({ primary, others })}`)
      await onUpdateLead(lead._id, {
        contactName: primary.name,
        contactRole: primary.role,
        contactPhone: primary.phone,
        contactEmail: primary.email,
        contacts: others,
      })
    } finally {
      setBusy(false)
    }
  }

  const fields = (row: Row, onChange: (change: Partial<Row>) => void, label: string) => (
    <div className="crm-lead-contact-fields" role="group" aria-label={label}>
      {(['name', 'role', 'phone', 'email'] as const).map((key) => (
        <label key={key}>
          <span>{t(`crmContacts.field.${key}`)}</span>
          <input
            className="portal-input"
            type={key === 'email' ? 'email' : key === 'phone' ? 'tel' : 'text'}
            maxLength={key === 'email' ? 200 : key === 'phone' ? 40 : 120}
            value={row[key]}
            disabled={!canManageCrm || busy}
            onChange={(event) => onChange({ [key]: event.target.value })}
          />
        </label>
      ))}
    </div>
  )

  return (
    <CrmPanelCard
      title={t('crmContacts.title')}
      id="crm-lead-contacts-title"
      count={1 + state.others.filter(filled).length}
    >
      <div className="crm-lead-contacts">
        <h4>{t('crmContacts.primary')}</h4>
        {fields(state.primary, setPrimary, t('crmContacts.primary'))}
        <h4>{t('crmContacts.others')}</h4>
        {state.others.length === 0 && <p className="crm-lead-dim">{t('crmContacts.empty')}</p>}
        <ul>
          {state.others.map((row, index) => (
            <li key={index} className="crm-lead-contact">
              {fields(row, (change) => setOther(index, change), `${t('crmContacts.others')} ${index + 1}`)}
              {canManageCrm && (
                <div className="crm-lead-contact-actions">
                  <button
                    type="button"
                    className="portal-button secondary"
                    disabled={busy || !filled(row)}
                    onClick={() => promote(index)}
                  >
                    {t('crmContacts.makePrimary')}
                  </button>
                  <button
                    type="button"
                    className="portal-button secondary"
                    disabled={busy}
                    onClick={() => setState((s) => ({ ...s, others: s.others.filter((_, i) => i !== index) }))}
                  >
                    {t('crmContacts.remove')}
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
        {canManageCrm && (
          <div className="crm-lead-contact-actions">
            <button
              type="button"
              className="portal-button secondary"
              disabled={busy || state.others.length >= MAX_CONTACTS}
              onClick={() => setState((s) => ({ ...s, others: [...s.others, { ...EMPTY }] }))}
            >
              {t('crmContacts.add')}
            </button>
            <button type="button" className="portal-button" disabled={busy || !dirty} onClick={() => void save()}>
              {t('crmContacts.save')}
            </button>
          </div>
        )}
        {message && (
          <p role="status" className="crm-lead-dim">
            {message}
          </p>
        )}
      </div>
    </CrmPanelCard>
  )
}
