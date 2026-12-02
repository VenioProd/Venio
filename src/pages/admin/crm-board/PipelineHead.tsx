import type { ReactNode } from 'react'
import { CrmPageHead } from '../../../components/admin/crm-ui'
import { useI18n } from '../../../context/I18nContext'
import { formatEuro } from './rich/columns'

/**
 * En-tête de la page Pipeline : titre, chapô avec les totaux de l'écran (leads ouverts, montant,
 * pondéré) et actions. Sans totaux (chargement), le chapô est omis plutôt qu'inventé.
 */
export default function PipelineHead({
  title,
  totals,
  summary,
  actions,
}: {
  title?: string
  totals?: { count: number; open: number; weighted: number }
  /** Chiffres de l'écran déjà mis en forme : remplacent le chapô calculé depuis `totals`. */
  summary?: ReactNode
  actions?: ReactNode
}) {
  const { t } = useI18n()
  return (
    <CrmPageHead
      title={title ?? t('shell.crm.tab.pipeline')}
      lede={
        summary ??
        (totals
          ? t('crmSuivre.pipeline.lede', {
              count: totals.count,
              open: formatEuro(totals.open),
              weighted: formatEuro(totals.weighted),
            })
          : undefined)
      }
      actions={actions}
    />
  )
}
