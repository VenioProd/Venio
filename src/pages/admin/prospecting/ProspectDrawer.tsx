import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import ConfirmDialog from '../../../components/ui/ConfirmDialog'
import Drawer from '../../../components/ui/Drawer'
import { CrmChip } from '../../../components/admin/crm-ui'
import { useI18n } from '../../../context/I18nContext'
import { CRM_PATHS } from '../../../lib/crmNavigation'
import { PROSPECT_CHANNELS, prospecting, type Prospect } from '../../../services/prospecting'
import NoticeBanner from './NoticeBanner'
import { ChannelChip, errorText, Field, formatDate, StageChip, VerdictChip, type Notice } from './shared'

const TEXT_FIELDS = [
  'company',
  'city',
  'contactName',
  'contactRole',
  'email',
  'phone',
  'whatsapp',
  'website',
  'instagram',
  'facebook',
  'linkedin',
  'contactFormUrl',
] as const
type Draft = Record<(typeof TEXT_FIELDS)[number] | 'preferredChannel' | 'nextFollowUpAt' | 'notes', string>

const pad = (value: number) => String(value).padStart(2, '0')
/** Jour local pour un champ date : `toISOString` décalerait d'un jour le soir. */
function dayValue(value: string | null): string {
  if (!value) return ''
  const date = new Date(value)
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}
const draftOf = (prospect: Prospect): Draft => ({
  ...(Object.fromEntries(TEXT_FIELDS.map((key) => [key, prospect[key]])) as Record<
    (typeof TEXT_FIELDS)[number],
    string
  >),
  preferredChannel: prospect.preferredChannel ?? '',
  nextFollowUpAt: dayValue(prospect.nextFollowUpAt),
  notes: prospect.notes,
})

/** Fiche d'un prospect : jugement du site, coordonnées modifiables, messages, conversion et opposition. */
export default function ProspectDrawer({
  id,
  canDelete,
  onClose,
  onChanged,
}: {
  id: string
  canDelete: boolean
  onClose: () => void
  onChanged: () => void
}) {
  const { t } = useI18n()
  const navigate = useNavigate()
  const [prospect, setProspect] = useState<Prospect>()
  const [draft, setDraft] = useState<Draft>()
  const [notice, setNotice] = useState<Notice | null>(null)
  const [confirm, setConfirm] = useState<'oppose' | 'delete' | null>(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    let active = true
    prospecting.get(id).then(
      (data) => {
        if (!active) return
        setProspect(data)
        setDraft(draftOf(data))
      },
      (err) => active && setNotice({ tone: 'red', title: errorText(err) }),
    )
    return () => {
      active = false
    }
  }, [id])

  const run = async (action: () => Promise<void>) => {
    setBusy(true)
    try {
      await action()
    } catch (err) {
      setNotice({ tone: 'red', title: errorText(err) })
    } finally {
      setBusy(false)
      setConfirm(null)
    }
  }
  const save = () =>
    run(async () => {
      if (!prospect || !draft) return
      const before = draftOf(prospect)
      // Seuls les champs touchés partent : un agent a pu enrichir la fiche entre-temps.
      const changes: Record<string, unknown> = Object.fromEntries(
        Object.entries(draft).filter(([key, value]) => value !== before[key as keyof Draft]),
      )
      if ('preferredChannel' in changes) changes.preferredChannel = draft.preferredChannel || null
      if ('nextFollowUpAt' in changes)
        changes.nextFollowUpAt = draft.nextFollowUpAt ? new Date(`${draft.nextFollowUpAt}T09:00`).toISOString() : null
      if (Object.keys(changes).length > 0) await prospecting.update(id, changes)
      const saved = await prospecting.get(id)
      setProspect(saved)
      setDraft(draftOf(saved))
      setNotice({ tone: 'green', title: t('prospecting.detail.saved') })
      onChanged()
    })
  const convert = () =>
    run(async () => {
      const { leadId } = await prospecting.convert(id)
      navigate(CRM_PATHS.lead(leadId))
    })
  const closed = prospect?.stage === 'CONVERTED' || prospect?.stage === 'DISCARDED'

  return (
    <>
      <Drawer
        open
        size="lg"
        onClose={onClose}
        title={prospect?.company ?? t('prospecting.loading')}
        closeLabel={t('prospecting.close')}
        closeOnBackdrop={false}
        onSubmit={(event) => {
          event.preventDefault()
          void save()
        }}
        footer={
          prospect && (
            <>
              {canDelete && (
                <button type="button" className="crm-ui-btn crm-ui-btn--danger" onClick={() => setConfirm('delete')}>
                  {t('prospecting.detail.delete')}
                </button>
              )}
              {!prospect.doNotContact && (
                <button type="button" className="crm-ui-btn" onClick={() => setConfirm('oppose')}>
                  {t('prospecting.detail.oppose')}
                </button>
              )}
              {prospect.lead ? (
                <Link className="crm-ui-btn" to={CRM_PATHS.lead(prospect.lead)}>
                  {t('prospecting.detail.openLead')}
                </Link>
              ) : (
                !closed && (
                  <button type="button" className="crm-ui-btn" disabled={busy} onClick={() => void convert()}>
                    {t('prospecting.detail.convert')}
                  </button>
                )
              )}
              <button type="submit" className="crm-ui-btn crm-ui-btn--primary" disabled={busy}>
                {t('prospecting.detail.save')}
              </button>
            </>
          )
        }
      >
        <div className="prospecting-detail">
          <NoticeBanner notice={notice} />
          {prospect && draft && (
            <>
              <section>
                <div className="prospecting-chips">
                  <StageChip stage={prospect.stage} />
                  {prospect.preferredChannel && <ChannelChip channel={prospect.preferredChannel} />}
                  {prospect.googleRating !== null && (
                    <CrmChip>
                      {t('prospecting.detail.google')}{' '}
                      {t('prospecting.detail.googleValue', {
                        rating: prospect.googleRating,
                        count: prospect.googleReviewCount ?? 0,
                      })}
                    </CrmChip>
                  )}
                  {prospect.mockupUrl && (
                    <a
                      className="crm-ui-btn crm-ui-btn--sm crm-ui-btn--soft"
                      href={`${prospect.mockupUrl}?apercu=1`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t('prospecting.mockup.open')}
                    </a>
                  )}
                </div>
                {prospect.discardReason && (
                  <p>
                    {t('prospecting.detail.discardReason')} : {prospect.discardReason}
                  </p>
                )}
              </section>
              <section>
                <h3>{t('prospecting.detail.site')}</h3>
                <div className="prospecting-chips">
                  <VerdictChip verdict={prospect.siteVerdict} />
                  {prospect.siteScore !== null && (
                    <span>{t('prospecting.scoreOutOf', { score: prospect.siteScore })}</span>
                  )}
                  {prospect.website && (
                    <a href={prospect.website} target="_blank" rel="noopener noreferrer">
                      {prospect.website}
                    </a>
                  )}
                </div>
                {prospect.siteSummary && <p>{prospect.siteSummary}</p>}
                {prospect.siteIssues.length > 0 && (
                  <ul>
                    {prospect.siteIssues.map((issue) => (
                      <li key={issue}>{issue}</li>
                    ))}
                  </ul>
                )}
              </section>
              <section>
                <h3>{t('prospecting.detail.contact')}</h3>
                {prospect.hook && (
                  <p>
                    <strong>{t('prospecting.detail.hook')}</strong> : {prospect.hook}
                  </p>
                )}
                {prospect.channelReason && <p>{prospect.channelReason}</p>}
                <div className="prospecting-form">
                  {TEXT_FIELDS.map((key) => (
                    <Field key={key} label={t(`prospecting.field.${key}`)}>
                      {(fieldId) => (
                        <input
                          id={fieldId}
                          value={draft[key]}
                          required={key === 'company'}
                          type={key === 'email' ? 'email' : key === 'phone' || key === 'whatsapp' ? 'tel' : 'text'}
                          onChange={(event) => setDraft({ ...draft, [key]: event.target.value })}
                        />
                      )}
                    </Field>
                  ))}
                  <Field label={t('prospecting.field.preferredChannel')}>
                    {(fieldId) => (
                      <select
                        id={fieldId}
                        value={draft.preferredChannel}
                        onChange={(event) => setDraft({ ...draft, preferredChannel: event.target.value })}
                      >
                        <option value="">{t('prospecting.field.noChannel')}</option>
                        {PROSPECT_CHANNELS.map((key) => (
                          <option key={key} value={key}>
                            {t(`prospecting.channel.${key}`)}
                          </option>
                        ))}
                      </select>
                    )}
                  </Field>
                  <Field label={t('prospecting.field.nextFollowUpAt')}>
                    {(fieldId) => (
                      <input
                        id={fieldId}
                        type="date"
                        value={draft.nextFollowUpAt}
                        onChange={(event) => setDraft({ ...draft, nextFollowUpAt: event.target.value })}
                      />
                    )}
                  </Field>
                  <Field label={t('prospecting.field.notes')} wide>
                    {(fieldId) => (
                      <textarea
                        id={fieldId}
                        value={draft.notes}
                        maxLength={5000}
                        onChange={(event) => setDraft({ ...draft, notes: event.target.value })}
                      />
                    )}
                  </Field>
                </div>
              </section>
              <section>
                <h3>{t('prospecting.detail.messages')}</h3>
                <p>
                  {t('prospecting.detail.contactCount')} : {prospect.contactCount}
                </p>
                {prospect.messages.length === 0 && <p>{t('prospecting.detail.noMessages')}</p>}
                {prospect.messages.map((message) => (
                  <div key={message._id} className="crm-ui-card">
                    <div className="prospecting-chips">
                      <ChannelChip channel={message.channel} />
                      <CrmChip>{t(`prospecting.status.${message.status}`)}</CrmChip>
                      {message.sentAt && <span>{formatDate(message.sentAt, true)}</span>}
                    </div>
                    {message.subject && <p className="prospecting-message__subject">{message.subject}</p>}
                    <p className="prospecting-message__body">{message.body}</p>
                  </div>
                ))}
              </section>
              <section>
                <h3>{t('prospecting.detail.sources')}</h3>
                {prospect.sources.length === 0 ? (
                  <p>{t('prospecting.detail.noSources')}</p>
                ) : (
                  <ul>
                    {prospect.sources.map((source) => (
                      <li key={source}>
                        <a href={source} target="_blank" rel="noopener noreferrer">
                          {source}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </>
          )}
        </div>
      </Drawer>
      {prospect && (
        <>
          <ConfirmDialog
            open={confirm === 'oppose'}
            variant="warning"
            title={t('prospecting.detail.opposeTitle', { company: prospect.company })}
            message={t('prospecting.detail.opposeText')}
            confirmLabel={t('prospecting.detail.oppose')}
            busy={busy}
            onCancel={() => setConfirm(null)}
            onConfirm={() =>
              void run(async () => {
                await prospecting.bulk([id], 'oppose')
                onChanged()
                onClose()
              })
            }
          />
          <ConfirmDialog
            open={confirm === 'delete'}
            variant="danger"
            title={t('prospecting.detail.deleteTitle', { company: prospect.company })}
            message={t('prospecting.detail.deleteText')}
            confirmLabel={t('prospecting.detail.delete')}
            busy={busy}
            onCancel={() => setConfirm(null)}
            onConfirm={() =>
              void run(async () => {
                await prospecting.remove(id)
                onChanged()
                onClose()
              })
            }
          />
        </>
      )}
    </>
  )
}
