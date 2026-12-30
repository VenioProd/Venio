import type { CSSProperties } from 'react'
import { useI18n } from '../../../../context/I18nContext'
import { CRM_STATUSES } from '../constants'
import { STATUS_PROBABILITY, formatEuro } from './columns'

export interface StageTotal {
  status: string
  count: number
  budget: number
}

interface PipelineBandProps {
  /** Faux tant que les totaux ne sont pas arrivés, ou s'ils n'ont pas pu l'être : aucun zéro n'est affiché. */
  known: boolean
  count: number
  open: number
  weighted: number
  idle: number
  late: number
  won: { count: number; amount: number; lost: number }
  stages: StageTotal[]
  /** Étape filtrée, vide sans filtre. */
  status: string
  lateOnly: boolean
  onStatus: (status: string) => void
  onLate: () => void
}

const OPEN_STAGES = CRM_STATUSES.filter(({ key }) => key !== 'WON' && key !== 'LOST')

/**
 * Bandeau du pipeline : le montant ouvert, puis une barre de verre découpée par étape. Une étape est large de
 * son montant et d'autant plus lumineuse qu'elle est proche de la signature ; un clic filtre la liste.
 * Sans aucun budget saisi, les largeurs et le grand chiffre suivent le nombre de fiches.
 */
export default function PipelineBand({
  known,
  count,
  open,
  weighted,
  idle,
  late,
  won,
  stages,
  status,
  lateOnly,
  onStatus,
  onLate,
}: PipelineBandProps) {
  const { t } = useI18n()
  const valued = open > 0
  if (!known)
    return (
      <section className="crm-band" aria-label={t('crmRich.kpi.aria')}>
        <div className="crm-band__main">
          <b className="bt-huge">–</b>
        </div>
      </section>
    )
  const countLabel = t(count === 1 ? 'crmSuivre.stat.oneOpen' : 'crmSuivre.stat.count')
  return (
    <section className="crm-band" aria-label={t('crmRich.kpi.aria')}>
      <div className="crm-band__main">
        <b className="bt-huge">{valued ? formatEuro(open) : count}</b>
        <p>
          {valued && (
            <>
              <b>{count}</b>{' '}
            </>
          )}
          <span>{countLabel}</span>
          {valued && (
            <span>
              , <b>{formatEuro(weighted)}</b> {t('crmSuivre.stat.weighted')}
            </span>
          )}
        </p>
      </div>
      <div className="crm-band__stages" role="group" aria-label={t('crmSuivre.band.stages')}>
        {OPEN_STAGES.map(({ key, labelKey }) => {
          const stage = stages.find((item) => item.status === key)
          const size = (valued ? stage?.budget : stage?.count) ?? 0
          return (
            <button
              key={key}
              type="button"
              aria-pressed={status === key}
              data-empty={!stage?.count || undefined}
              style={
                {
                  flexGrow: size ? size / (valued ? open : count || 1) : 0,
                  '--lit': `${20 + (STATUS_PROBABILITY[key] ?? 0) * 1.2}%`,
                } as CSSProperties
              }
              onClick={() => onStatus(status === key ? '' : key)}
            >
              <i aria-hidden="true" />
              <span>
                {t(labelKey)} <small>{stage?.count ?? 0}</small>
              </span>
              {valued && <span className="crm-band__amount">{formatEuro(stage?.budget ?? 0)}</span>}
            </button>
          )
        })}
      </div>
      <div className="crm-band__facts">
        <button type="button" aria-pressed={lateOnly} data-late={late > 0 || undefined} onClick={onLate}>
          {late > 0 && <b>{late}</b>}{' '}
          {t(late === 1 ? 'crmSuivre.stat.oneLate' : late ? 'crmSuivre.stat.late' : 'crmSuivre.stat.lateNone')}
        </button>
        <p>
          <b>{t('crmSuivre.stat.wonMonth', { count: won.count })}</b>{' '}
          {t('crmSuivre.stat.wonMonthHint', { amount: formatEuro(won.amount), lost: won.lost })}
        </p>
        <p>
          <b>{idle}</b> {t('crmSuivre.stat.idle')}
        </p>
      </div>
    </section>
  )
}
