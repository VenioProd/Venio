import { useState } from 'react'
import { confirmDialog } from '../../../components/ui/dialogs'
import { useI18n } from '../../../context/I18nContext'
import { useToast } from '../../../context/ToastContext'
import { formatDate } from '../../../i18n/format'
import { apiDownload, apiFetch } from '../../../lib/api'
import type { Client } from '../../../types/client.types'
import './clientPrivacy.css'

/**
 * Droits RGPD d'un compte client (constat R-08) :
 * - export JSON (GET /api/admin/clients/:id/personal-data, permission manage_clients) ;
 * - effacement par anonymisation (POST /api/admin/clients/:id/erase, SUPER_ADMIN, client archivé),
 *   derrière une confirmation qui exige de recopier l'adresse e-mail du client.
 */

interface Props {
  clientId: string
  client: Client
  /** SUPER_ADMIN : seul rôle autorisé par le serveur à effacer. */
  canErase: boolean
  /** Relecture de la fiche après effacement. */
  onErased: () => void
}

const longDate = (iso: string) => formatDate(iso, { day: 'numeric', month: 'long', year: 'numeric' })

export default function ClientPrivacyPanel({ clientId, client, canErase, onErased }: Props) {
  const { t } = useI18n()
  const { showToast } = useToast()
  const [busy, setBusy] = useState<'export' | 'erase' | null>(null)
  const archived = client.status === 'ARCHIVE'
  const anonymizedAt = client.anonymizedAt ?? null

  const exportData = async () => {
    setBusy('export')
    try {
      const { blob, filename } = await apiDownload(`/api/admin/clients/${clientId}/personal-data`)
      const href = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = href
      link.download = filename || `client-${clientId}-donnees-personnelles.json`
      document.body.appendChild(link)
      link.click()
      link.remove()
      URL.revokeObjectURL(href)
      showToast(t('rgpdAdmin.client.exportDone'), 'success')
    } catch (err: unknown) {
      showToast((err as Error).message || t('rgpdAdmin.client.exportError'), 'error')
    } finally {
      setBusy(null)
    }
  }

  const erase = async () => {
    const ok = await confirmDialog({
      title: t('rgpdAdmin.client.confirmTitle'),
      message: (
        <>
          <span>{t('rgpdAdmin.client.confirmMessage')}</span>
          <ErasureScope />
        </>
      ),
      confirmLabel: t('rgpdAdmin.client.confirmAction'),
      variant: 'danger',
      requireText: client.email,
      requireTextLabel: t('rgpdAdmin.client.confirmTypeLabel', { email: client.email }),
    })
    if (!ok) return
    setBusy('erase')
    try {
      await apiFetch(`/api/admin/clients/${clientId}/erase`, {
        method: 'POST',
        body: JSON.stringify({ confirm: true }),
      })
      showToast(t('rgpdAdmin.client.eraseDone'), 'success')
      onErased()
    } catch (err: unknown) {
      showToast((err as Error).message || t('rgpdAdmin.client.eraseError'), 'error')
    } finally {
      setBusy(null)
    }
  }

  return (
    <section className="portal-card client-privacy" aria-labelledby="client-privacy-title">
      <h2 id="client-privacy-title" className="client-privacy__title">
        {t('rgpdAdmin.client.title')}
      </h2>
      <p className="client-privacy__text">{t('rgpdAdmin.client.intro')}</p>
      <button type="button" className="portal-button secondary" onClick={exportData} disabled={busy !== null}>
        {busy === 'export' ? t('rgpdAdmin.client.exporting') : t('rgpdAdmin.client.export')}
      </button>

      <div className="client-privacy__erase">
        <p className="client-privacy__text">{t('rgpdAdmin.client.eraseIntro')}</p>
        {anonymizedAt ? (
          <p className="client-privacy__note" role="status">
            {t('rgpdAdmin.client.erased', { date: longDate(anonymizedAt) })}
          </p>
        ) : (
          <>
            <ErasureScope />
            {!canErase && <p className="client-privacy__note">{t('rgpdAdmin.client.superAdminOnly')}</p>}
            {canErase && !archived && <p className="client-privacy__note">{t('rgpdAdmin.client.notArchived')}</p>}
            {canErase && (
              <button
                type="button"
                className="portal-button client-privacy__danger"
                onClick={erase}
                disabled={busy !== null || !archived}
              >
                {busy === 'erase' ? t('rgpdAdmin.client.erasing') : t('rgpdAdmin.client.erase')}
              </button>
            )}
          </>
        )}
      </div>
    </section>
  )
}

/** Ce que l'effacement retire et ce qu'il garde (miroir de lib/clientPrivacy.ts côté serveur). */
function ErasureScope() {
  const { t } = useI18n()
  return (
    <div className="client-privacy__scope">
      <div>
        <h3>{t('rgpdAdmin.client.deletedTitle')}</h3>
        <ul>
          <li>{t('rgpdAdmin.client.deleted.identity')}</li>
          <li>{t('rgpdAdmin.client.deleted.contacts')}</li>
          <li>{t('rgpdAdmin.client.deleted.access')}</li>
        </ul>
      </div>
      <div>
        <h3>{t('rgpdAdmin.client.keptTitle')}</h3>
        <ul>
          <li>{t('rgpdAdmin.client.kept.company')}</li>
          <li>{t('rgpdAdmin.client.kept.projects')}</li>
          <li>{t('rgpdAdmin.client.kept.billing')}</li>
        </ul>
      </div>
    </div>
  )
}
