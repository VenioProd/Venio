import { useState, type ReactNode } from 'react'
import { Copy, Check, ExternalLink } from 'lucide-react'
import type { TestAccount } from '../../services/beta'
import { useI18n } from '../../context/I18nContext'
import './AccountCard.css'

export default function AccountCard({ account, children }: { account: TestAccount; children?: ReactNode }) {
  const { t } = useI18n()
  const [copied, setCopied] = useState('')
  async function copy(field: 'login' | 'password') {
    try {
      await navigator.clipboard.writeText(account[field])
      setCopied(field)
    } catch {
      setCopied('error')
    }
  }
  return (
    <article className="bt-account">
      <header>
        <strong>{account.profile}</strong>
        <a href={account.url} target="_blank" rel="noreferrer">
          {new URL(account.url).host} <ExternalLink size={14} aria-hidden />
        </a>
      </header>
      {(['login', 'password'] as const).map((field) => {
        const label = t(field === 'login' ? 'beta.accounts.login' : 'beta.accounts.password')
        return (
          <div key={field} className="bt-account-value">
            <span>{label}</span>
            <code dir="ltr">{account[field]}</code>
            <button type="button" aria-label={t('beta.accounts.copy', { label })} onClick={() => void copy(field)}>
              {copied === field ? <Check size={16} /> : <Copy size={16} />}
            </button>
          </div>
        )
      })}
      {copied === 'error' && <p role="alert">{t('beta.accounts.copyFailed')}</p>}
      {children}
    </article>
  )
}
