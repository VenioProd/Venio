import { useCallback, useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Copy, ExternalLink, MailOpen, Send } from 'lucide-react'
import ConfirmDialog from '../../../components/ui/ConfirmDialog'
import { CrmBanner, CrmChip, CrmEmpty, CrmPageHead, CrmStickyBar } from '../../../components/admin/crm-ui'
import { useI18n } from '../../../context/I18nContext'
import type { MessageKey } from '../../../i18n'
import {
  MESSAGE_STATUSES,
  PROSPECT_CHANNELS,
  prospecting,
  type MessageItem,
  type MessageStatus,
  type ProspectChannel,
} from '../../../services/prospecting'
import NoticeBanner from './NoticeBanner'
import { ChannelChip, errorText, Field, formatDate, useOverview, type Notice } from './shared'

const PLACEHOLDER = '{maquette}'
const REASONS = [
  'NOT_FOUND',
  'NOT_AUTOMATED',
  'NOT_A_DRAFT',
  'CLOSED',
  'DO_NOT_CONTACT',
  'NO_TARGET',
  'NO_MOCKUP',
  'NO_SOURCE',
]
const refOf = (item: MessageItem) => ({ prospect: item.prospect, message: item.message._id })

/** Messages rédigés par les agents : relecture, envoi en nombre des e-mails, envoi assisté des autres canaux. */
export default function MessagesView() {
  const { t } = useI18n()
  const [params, setParams] = useSearchParams()
  const { overview, reload: reloadOverview } = useOverview()
  const [items, setItems] = useState<MessageItem[]>()
  const [error, setError] = useState('')
  const [notice, setNotice] = useState<Notice | null>(null)
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set())
  const [confirming, setConfirming] = useState(false)
  const [busy, setBusy] = useState(false)

  const status = MESSAGE_STATUSES.find((value) => value === params.get('statut')) ?? 'DRAFT'
  const channel = PROSPECT_CHANNELS.find((value) => value === params.get('canal')) ?? ''
  const load = useCallback(
    () =>
      prospecting.messages(status, channel).then(
        (data) => {
          setItems(data.items)
          setError('')
        },
        (err) => setError(errorText(err)),
      ),
    [status, channel],
  )
  useEffect(() => {
    void load()
  }, [load])

  const setFilter = (key: string, value: string) => {
    setSelected(new Set())
    setParams(
      (current) => {
        const next = new URLSearchParams(current)
        if (value) next.set(key, value)
        else next.delete(key)
        return next
      },
      { replace: true },
    )
  }
  const refresh = () => {
    void load()
    void reloadOverview()
  }
  const act = async (action: () => Promise<unknown>, done?: string) => {
    try {
      await action()
      setNotice(done ? { tone: 'green', title: done } : null)
      refresh()
      return true
    } catch (err) {
      setNotice({ tone: 'red', title: errorText(err) })
      return false
    }
  }

  const canSend = overview?.canSend ?? false
  const emails = status === 'DRAFT' && canSend ? (items ?? []).filter((item) => item.automated) : []
  const chosen = emails.filter((item) => selected.has(item.message._id))
  const reason = (code: string) =>
    REASONS.includes(code) ? t(`prospecting.reason.${code}` as MessageKey) : code || t('prospecting.none')

  const approve = async () => {
    setBusy(true)
    try {
      const result = await prospecting.approve(chosen.map(refOf))
      const names = new Map(chosen.map((item) => [item.message._id, item.company]))
      setNotice({
        tone: result.refused.length ? 'amber' : 'green',
        title: t('prospecting.messages.approved', { count: result.approved }),
        lines: result.refused.map(
          (entry) =>
            `${t('prospecting.messages.refused', {
              company: names.get(entry.message) ?? '',
              reason: reason(entry.reason),
            })}.`,
        ),
      })
      setSelected(new Set())
      refresh()
    } catch (err) {
      setNotice({ tone: 'red', title: errorText(err) })
    } finally {
      setBusy(false)
      setConfirming(false)
    }
  }

  return (
    <div className="prospecting-stack">
      <CrmPageHead title={t('prospecting.messages.title')} lede={t('prospecting.messages.lede')} />
      {overview && (
        <CrmBanner
          tone={overview.settings.sendingPaused ? 'amber' : 'blue'}
          title={
            overview.settings.sendingPaused
              ? t('prospecting.messages.paused')
              : t('prospecting.messages.quota', {
                  sent: overview.sentToday,
                  limit: overview.settings.dailyEmailLimit,
                  queued: overview.queued,
                })
          }
          actions={
            canSend && (
              <button
                type="button"
                className="crm-ui-btn"
                onClick={() =>
                  void act(() => prospecting.saveSettings({ sendingPaused: !overview.settings.sendingPaused }))
                }
              >
                {t(overview.settings.sendingPaused ? 'prospecting.messages.resume' : 'prospecting.messages.pause')}
              </button>
            )
          }
        >
          {canSend ? t('prospecting.messages.quotaHint') : t('prospecting.messages.adminOnly')}
        </CrmBanner>
      )}
      <div className="prospecting-stages" role="group" aria-label={t('prospecting.messages.statusAria')}>
        {MESSAGE_STATUSES.filter((value) => value !== 'SENDING').map((value: MessageStatus) => (
          <button
            type="button"
            key={value}
            aria-pressed={status === value}
            onClick={() => setFilter('statut', value === 'DRAFT' ? '' : value)}
          >
            {t(`prospecting.status.${value}`)}
          </button>
        ))}
      </div>
      <div className="prospecting-filters">
        <select
          aria-label={t('prospecting.filter.channel')}
          value={channel}
          onChange={(event) => setFilter('canal', event.target.value as ProspectChannel | '')}
        >
          <option value="">{t('prospecting.filter.allChannels')}</option>
          {PROSPECT_CHANNELS.map((key) => (
            <option key={key} value={key}>
              {t(`prospecting.channel.${key}`)}
            </option>
          ))}
        </select>
        {emails.length > 0 && (
          <label className="prospecting-check">
            <input
              type="checkbox"
              checked={chosen.length === emails.length}
              onChange={(event) =>
                setSelected(new Set(event.target.checked ? emails.map((item) => item.message._id) : []))
              }
            />
            {t('prospecting.messages.selectAll')}
          </label>
        )}
      </div>
      <NoticeBanner notice={error ? { tone: 'red', title: error } : notice} />
      {status === 'DRAFT' && items?.some((item) => !item.automated) && (
        <CrmBanner tone="grey" title={t('prospecting.messages.manualTitle')}>
          {t('prospecting.messages.manualText')}
        </CrmBanner>
      )}
      {!items && !error && <p role="status">{t('prospecting.loading')}</p>}
      {items?.length === 0 && (
        <div className="crm-ui-card">
          <CrmEmpty
            icon={<MailOpen size={22} />}
            title={t('prospecting.messages.empty')}
            action={
              <Link className="crm-ui-btn" to="/admin/crm/prospection">
                {t('prospecting.messages.goProspects')}
              </Link>
            }
          >
            {status === 'DRAFT' && t('prospecting.messages.emptyHint')}
          </CrmEmpty>
        </div>
      )}
      {items?.map((item) => (
        <MessageCard
          key={item.message._id}
          item={item}
          canSend={canSend}
          reason={reason}
          selected={selected.has(item.message._id)}
          onSelect={
            emails.includes(item)
              ? (on) => {
                  const next = new Set(selected)
                  if (on) next.add(item.message._id)
                  else next.delete(item.message._id)
                  setSelected(next)
                }
              : undefined
          }
          act={act}
        />
      ))}
      {chosen.length > 0 && (
        <CrmStickyBar
          actions={
            <>
              <button type="button" className="crm-ui-btn crm-ui-btn--ghost" onClick={() => setSelected(new Set())}>
                {t('prospecting.clear')}
              </button>
              <button type="button" className="crm-ui-btn crm-ui-btn--primary" onClick={() => setConfirming(true)}>
                <Send aria-hidden="true" />
                {t('prospecting.messages.approve')}
              </button>
            </>
          }
        >
          {t('prospecting.messages.selected', { count: chosen.length })}
        </CrmStickyBar>
      )}
      <ConfirmDialog
        open={confirming}
        title={t('prospecting.messages.approveTitle', { count: chosen.length })}
        message={t('prospecting.messages.approveText', { limit: overview?.settings.dailyEmailLimit ?? 0 })}
        confirmLabel={t('prospecting.messages.approve')}
        busy={busy}
        onCancel={() => setConfirming(false)}
        onConfirm={() => void approve()}
      />
    </div>
  )
}

function MessageCard({
  item,
  canSend,
  reason,
  selected,
  onSelect,
  act,
}: {
  item: MessageItem
  canSend: boolean
  reason: (code: string) => string
  selected: boolean
  onSelect?: (on: boolean) => void
  act: (action: () => Promise<unknown>, done?: string) => Promise<boolean>
}) {
  const { t } = useI18n()
  const { message } = item
  const [edit, setEdit] = useState<{ subject: string; body: string } | null>(null)
  const [manual, setManual] = useState<{ text: string; link: string } | null>(null)
  const [copied, setCopied] = useState(false)
  const ref = refOf(item)
  const channelLabel = t(`prospecting.channel.${message.channel}`)

  return (
    <article className="crm-ui-card prospecting-message">
      {onSelect ? (
        <input
          type="checkbox"
          aria-label={t('prospecting.messages.selectOne', { company: item.company })}
          checked={selected}
          onChange={(event) => onSelect(event.target.checked)}
        />
      ) : (
        <span />
      )}
      <div>
        <div className="prospecting-chips">
          <strong>{item.company}</strong>
          <ChannelChip channel={message.channel} />
          {message.kind === 'FOLLOW_UP' && <CrmChip tone="amber">{t('prospecting.kind.FOLLOW_UP')}</CrmChip>}
          <span className="prospecting-help">
            {[item.contactName, message.channel === 'EMAIL' && item.email, formatDate(message.sentAt, true)]
              .filter(Boolean)
              .join(' · ')}
          </span>
        </div>
        {edit ? (
          <form
            className="prospecting-form"
            onSubmit={async (event) => {
              event.preventDefault()
              if (await act(() => prospecting.editMessage(ref, edit))) setEdit(null)
            }}
          >
            {message.channel === 'EMAIL' && (
              <Field label={t('prospecting.messages.subject')} wide>
                {(id) => (
                  <input
                    id={id}
                    required
                    maxLength={200}
                    value={edit.subject}
                    onChange={(event) => setEdit({ ...edit, subject: event.target.value })}
                  />
                )}
              </Field>
            )}
            <Field
              label={t('prospecting.messages.body')}
              hint={
                item.hasMockup ? t('prospecting.messages.placeholderHint', { placeholder: PLACEHOLDER }) : undefined
              }
              wide
            >
              {(id, hintId) => (
                <textarea
                  id={id}
                  aria-describedby={hintId}
                  required
                  rows={9}
                  maxLength={5000}
                  value={edit.body}
                  onChange={(event) => setEdit({ ...edit, body: event.target.value })}
                />
              )}
            </Field>
            <div className="prospecting-chips prospecting-field--wide">
              <button type="submit" className="crm-ui-btn crm-ui-btn--primary">
                {t('prospecting.messages.save')}
              </button>
              <button type="button" className="crm-ui-btn" onClick={() => setEdit(null)}>
                {t('prospecting.messages.cancel')}
              </button>
            </div>
          </form>
        ) : (
          <>
            {message.subject && <p className="prospecting-message__subject">{message.subject}</p>}
            <p className="prospecting-message__body">
              {manual?.text ?? message.body.split(PLACEHOLDER).join(t('prospecting.messages.mockupLink'))}
            </p>
          </>
        )}
        {message.error && <p className="prospecting-error">{reason(message.error)}</p>}
        {!edit && (
          <div className="prospecting-chips">
            {message.status === 'DRAFT' && !item.automated && !manual && (
              <button
                type="button"
                className="crm-ui-btn crm-ui-btn--soft"
                onClick={() => void act(async () => setManual(await prospecting.manual(ref)))}
              >
                {t('prospecting.messages.prepare')}
              </button>
            )}
            {manual && (
              <>
                <button
                  type="button"
                  className="crm-ui-btn"
                  onClick={() => void navigator.clipboard.writeText(manual.text).then(() => setCopied(true))}
                >
                  <Copy aria-hidden="true" />
                  {t(copied ? 'prospecting.messages.copied' : 'prospecting.messages.copy')}
                </button>
                <a className="crm-ui-btn crm-ui-btn--soft" href={manual.link} target="_blank" rel="noopener noreferrer">
                  <ExternalLink aria-hidden="true" />
                  {t('prospecting.messages.openChannel', { channel: channelLabel })}
                </a>
                <button
                  type="button"
                  className="crm-ui-btn crm-ui-btn--primary"
                  onClick={() => void act(() => prospecting.markSent(ref), t('prospecting.messages.marked'))}
                >
                  {t('prospecting.messages.markSent')}
                </button>
              </>
            )}
            {message.status === 'DRAFT' && !manual && (
              <button
                type="button"
                className="crm-ui-btn"
                onClick={() => setEdit({ subject: message.subject, body: message.body })}
              >
                {t('prospecting.messages.edit')}
              </button>
            )}
            {canSend && ['APPROVED', 'FAILED', 'BLOCKED'].includes(message.status) && (
              <button type="button" className="crm-ui-btn" onClick={() => void act(() => prospecting.withdraw(ref))}>
                {t('prospecting.messages.withdraw')}
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
