import { useEffect, useState } from 'react'
import { Plus } from 'lucide-react'
import { useAuth } from '../../../context/AuthContext'
import { hasPermission, PERMISSIONS } from '../../../lib/permissions'
import { useI18n } from '../../../context/I18nContext'
import { getAccounts, removeAccount, saveAccount, type ManagedAccount, type BetaCampaign } from '../../../services/beta'
import { confirmDialog } from '../../../components/ui/dialogs'
import Modal from '../../../components/ui/Modal'
import AccountCard from '../../beta/AccountCard'

export default function AccountsPanel({ campaign }: { campaign: BetaCampaign }) {
  const { user } = useAuth()
  const { t } = useI18n()
  const manage = hasPermission(user, PERMISSIONS.MANAGE_BETA)
  const [accounts, setAccounts] = useState<ManagedAccount[] | null>(null)
  const [draft, setDraft] = useState<ManagedAccount | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(false)
  useEffect(() => {
    let active = true
    getAccounts(campaign._id)
      .then((data) => {
        if (active) setAccounts(data.accounts)
      })
      .catch(() => {
        if (active) setError(true)
      })
    return () => {
      active = false
    }
  }, [campaign._id])

  async function save() {
    if (!draft || busy) return
    setBusy(true)
    setError(false)
    const { _id, profile, login, url, password } = draft
    const fields = { profile: profile.trim(), login: login.trim(), url: url.trim(), password }
    try {
      const saved = await saveAccount(campaign._id, fields, _id)
      setAccounts((current) => [...(current ?? []).filter((row) => row._id !== _id), { ...fields, _id: saved._id }])
      setDraft(null)
    } catch {
      setError(true)
    } finally {
      setBusy(false)
    }
  }
  async function remove(row: ManagedAccount) {
    if (
      !(await confirmDialog({
        title: t('common.delete'),
        message: t('beta.accounts.remove', { profile: row.profile }),
        confirmLabel: t('common.delete'),
        variant: 'danger',
      }))
    )
      return
    setBusy(true)
    setError(false)
    try {
      await removeAccount(campaign._id, row._id)
      setAccounts((current) => (current ?? []).filter((item) => item._id !== row._id))
    } catch {
      setError(true)
    } finally {
      setBusy(false)
    }
  }
  const alert = error && (
    <p className="beta-error" role="alert">
      {t('beta.accounts.error')}
    </p>
  )
  if (!accounts) return alert || <p>{t('beta.shared.loading')}</p>
  return (
    <>
      <div className="bt-account-actions">
        <p className="beta-muted">{t('beta.accounts.hint')}</p>
        {manage && (
          <button
            type="button"
            className="beta-btn beta-btn-primary"
            disabled={busy}
            onClick={() => {
              setError(false)
              setDraft({
                _id: '',
                profile: '',
                login: '',
                password: '',
                url: campaign.targetUrl?.startsWith('https://') ? campaign.targetUrl : '',
              })
            }}
          >
            <Plus size={16} />
            {t('beta.accounts.add')}
          </button>
        )}
      </div>
      {!draft && alert}
      {!accounts.length && <p className="beta-muted">{t('beta.accounts.empty')}</p>}
      {accounts.map((row) => (
        <AccountCard key={row._id} account={row}>
          {manage && (
            <footer>
              <button
                type="button"
                className="beta-btn"
                disabled={busy}
                onClick={() => {
                  setError(false)
                  setDraft(row)
                }}
              >
                {t('common.edit')}
              </button>
              <button type="button" className="beta-btn" disabled={busy} onClick={() => void remove(row)}>
                {t('common.delete')}
              </button>
            </footer>
          )}
        </AccountCard>
      ))}
      {draft && (
        <Modal
          open
          title={t(draft._id ? 'beta.accounts.edit' : 'beta.accounts.add')}
          bodyClassName="beta-modal-form"
          onClose={() => {
            if (!busy) {
              setDraft(null)
              setError(false)
            }
          }}
          onSubmit={() => void save()}
          footer={
            <>
              <button
                type="button"
                className="beta-btn"
                disabled={busy}
                onClick={() => {
                  setDraft(null)
                  setError(false)
                }}
              >
                {t('common.cancel')}
              </button>
              <button type="submit" className="beta-btn beta-btn-primary" disabled={busy}>
                {t('common.save')}
              </button>
            </>
          }
        >
          {(['profile', 'url', 'login', 'password'] as const).map((field) => (
            <label key={field}>
              {t(`beta.accounts.${field}`)}
              <input
                type={field === 'url' ? 'url' : 'text'}
                required
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                maxLength={{ profile: 120, url: 500, login: 320, password: 1024 }[field]}
                value={draft[field]}
                onChange={(event) => setDraft({ ...draft, [field]: event.target.value })}
              />
            </label>
          ))}
          <p className="beta-muted">{t('beta.accounts.hint')}</p>
          {alert}
        </Modal>
      )}
    </>
  )
}
