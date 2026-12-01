import { ArrowLeft, Lock } from 'lucide-react'
import './crm.css'
import './lead/lead.css'
import { useI18n } from '../../../context/I18nContext'
import { CrmBanner, CrmSectionHead } from '../../../components/admin/crm-ui'
import LeadPrivacyPanel from './LeadPrivacyPanel'
import type { Lead } from '../../../types/crm.types'

interface Props {
  lead: Lead
  onClose: () => void
  onLeadChange: (updater: (prev: Lead | null) => Lead | null) => void
}

/**
 * Fiche réservée à un commercial externe, ouverte par le super-admin pour une demande sur les données personnelles :
 * identité, interlocuteurs et panneau RGPD, sans aucune écriture sur la fiche elle-même.
 */
export default function ReservedLeadView({ lead, onClose, onLeadChange }: Props) {
  const { t } = useI18n()
  const people = [
    { name: lead.contactName, role: lead.contactRole, email: lead.contactEmail, phone: lead.contactPhone },
    ...(lead.contacts ?? []),
  ].filter((person) => person.name || person.email || person.phone)

  return (
    <section className="crm-lead" aria-labelledby="crm-detail-title">
      <p className="crm-lead-back">
        <button type="button" className="crm-ui-btn crm-ui-btn--ghost crm-ui-btn--sm" onClick={onClose}>
          <ArrowLeft aria-hidden="true" /> {t('crm.detail.back')}
        </button>
      </p>
      <header className="crm-lead-head">
        <div className="crm-lead-id">
          <h1 id="crm-detail-title">{lead.company}</h1>
        </div>
      </header>
      <div className="crm-lead-banners">
        <CrmBanner tone="amber" role="status" icon={<Lock />} title={t('crmLead.reserved.title')}>
          {t('crmLead.reserved.body')}
        </CrmBanner>
      </div>
      <section className="crm-ui-card">
        <CrmSectionHead title={t('crmLead.reserved.contacts')} />
        <ul>
          {people.map((person, index) => (
            <li key={index}>{[person.name, person.role, person.email, person.phone].filter(Boolean).join(' · ')}</li>
          ))}
        </ul>
      </section>
      {/* Une réponse arrivée après le passage à une autre fiche ne doit pas s'y fondre. */}
      <LeadPrivacyPanel
        lead={lead}
        canManageCrm={false}
        onUpdateLead={() => Promise.resolve()}
        onLocalChange={(patch) => onLeadChange((prev) => (prev?._id === lead._id ? { ...prev, ...patch } : prev))}
      />
    </section>
  )
}
