import type { ReactNode } from 'react'
import { CrmPageHead } from '../../../components/admin/crm-ui'
import { useI18n } from '../../../context/I18nContext'

/** Titre de la page Pipeline (ou Clients signés) et ses actions. */
export default function PipelineHead({ title, actions }: { title?: string; actions?: ReactNode }) {
  const { t } = useI18n()
  return <CrmPageHead title={title ?? t('shell.crm.tab.pipeline')} actions={actions} />
}
