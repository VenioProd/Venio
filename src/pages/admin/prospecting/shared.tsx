import { useCallback, useEffect, useId, useState, type ReactNode } from 'react'
import { AtSign, BriefcaseBusiness, Camera, FileText, MessageCircle, Phone, Users } from 'lucide-react'
import { CrmChip, type CrmTone } from '../../../components/admin/crm-ui'
import { useI18n } from '../../../context/I18nContext'
import { intlLocale } from '../../../i18n'
import {
  prospecting,
  type ProspectChannel,
  type ProspectingOverview,
  type ProspectingSettings,
  type ProspectStage,
  type SiteVerdict,
} from '../../../services/prospecting'
import './prospecting.css'

export const errorText = (error: unknown) => (error instanceof Error ? error.message : String(error))

export function formatDate(value: string | null, withTime = false): string {
  if (!value) return ''
  return new Intl.DateTimeFormat(
    intlLocale(),
    withTime ? { dateStyle: 'short', timeStyle: 'short' } : { day: 'numeric', month: 'short' },
  ).format(new Date(value))
}

const CHANNEL_ICONS: Record<ProspectChannel, ReactNode> = {
  EMAIL: <AtSign size={14} />,
  WHATSAPP: <MessageCircle size={14} />,
  PHONE: <Phone size={14} />,
  INSTAGRAM: <Camera size={14} />,
  FACEBOOK: <Users size={14} />,
  LINKEDIN: <BriefcaseBusiness size={14} />,
  CONTACT_FORM: <FileText size={14} />,
}
const VERDICT_TONES: Record<SiteVerdict, CrmTone> = {
  PENDING: 'grey',
  NONE: 'red',
  POOR: 'orange',
  FAIR: 'amber',
  GOOD: 'green',
  VERY_GOOD: 'green',
}
const STAGE_TONES: Record<ProspectStage, CrmTone> = {
  FOUND: 'grey',
  QUALIFIED: 'grey',
  ENRICHED: 'blue',
  SITE_READY: 'blue',
  DRAFTED: 'amber',
  CONTACTED: 'orange',
  REPLIED: 'green',
  CONVERTED: 'green',
  DISCARDED: 'grey',
}

export function ChannelChip({ channel }: { channel: ProspectChannel }) {
  const { t } = useI18n()
  return <CrmChip icon={CHANNEL_ICONS[channel]}>{t(`prospecting.channel.${channel}`)}</CrmChip>
}
export function VerdictChip({ verdict }: { verdict: SiteVerdict }) {
  const { t } = useI18n()
  return <CrmChip tone={VERDICT_TONES[verdict]}>{t(`prospecting.verdict.${verdict}`)}</CrmChip>
}
export function StageChip({ stage }: { stage: ProspectStage }) {
  const { t } = useI18n()
  return (
    <CrmChip tone={STAGE_TONES[stage]} dot>
      {t(`prospecting.stage.${stage}`)}
    </CrmChip>
  )
}

/** Signe de vie toutes les 20 s au repos, toutes les 2 min pendant un lot : au-delà de 5 min, le poste est absent. */
const WORKER_FRESH_MS = 5 * 60 * 1000
export function workerOnline(settings: ProspectingSettings): boolean {
  return !!settings.workerSeenAt && Date.now() - new Date(settings.workerSeenAt).getTime() < WORKER_FRESH_MS
}
export function WorkerStatus({ settings }: { settings: ProspectingSettings }) {
  const { t } = useI18n()
  if (workerOnline(settings))
    return (
      <CrmChip tone="green" dot>
        {t('prospecting.worker.online', { name: settings.workerName })}
      </CrmChip>
    )
  return (
    <CrmChip tone="amber" dot>
      {settings.workerSeenAt
        ? t('prospecting.worker.offline', { date: formatDate(settings.workerSeenAt, true) })
        : t('prospecting.worker.never')}
    </CrmChip>
  )
}

export function useOverview() {
  const [overview, setOverview] = useState<ProspectingOverview>()
  const [error, setError] = useState('')
  const reload = useCallback(
    () =>
      prospecting.overview().then(
        (data) => {
          setOverview(data)
          setError('')
        },
        (err) => setError(errorText(err)),
      ),
    [],
  )
  useEffect(() => {
    void reload()
  }, [reload])
  return { overview, error, reload }
}

/** Champ avec libellé relié ; `children` reçoit l'identifiant à poser sur la saisie. */
export function Field({
  label,
  hint,
  wide = false,
  children,
}: {
  label: ReactNode
  hint?: ReactNode
  wide?: boolean
  children: (id: string, hintId: string | undefined) => ReactNode
}) {
  const id = useId()
  const hintId = hint ? `${id}-hint` : undefined
  return (
    <div className={`prospecting-field${wide ? ' prospecting-field--wide' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {children(id, hintId)}
      {hint && <small id={hintId}>{hint}</small>}
    </div>
  )
}

export interface Notice {
  tone: 'green' | 'red' | 'amber'
  title: string
  lines?: string[]
}
