import { CrmBanner } from '../../../components/admin/crm-ui'
import type { Notice } from './shared'

/** Résultat de la dernière action, annoncé aux lecteurs d'écran. */
export default function NoticeBanner({ notice }: { notice: Notice | null }) {
  if (!notice) return null
  return (
    <CrmBanner tone={notice.tone} title={notice.title} role={notice.tone === 'red' ? 'alert' : 'status'}>
      {notice.lines?.length ? notice.lines.join(' ') : undefined}
    </CrmBanner>
  )
}
