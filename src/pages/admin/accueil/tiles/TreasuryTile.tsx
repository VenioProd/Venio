import { useMemo, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Link } from 'react-router-dom'
import BentoList from '../../../../components/bento/BentoList'
import type { TileState } from '../../../../components/bento/layout'
import { buildChart, nearestStop } from '../../../../components/bento/treasuryChart'
import { useI18n } from '../../../../context/I18nContext'
import { formatDate, formatMoney } from '../../../../i18n/format'
import type { HomeTreasury } from '../../../../services/home'
import TreasuryCurve, { TreasuryLine } from './TreasuryCurve'

const euros = (value: number) => formatMoney(value, 'EUR', { maximumFractionDigits: 0 })
const day = (date: string) => formatDate(date, { day: 'numeric', month: 'long' })

/** Solde des comptes de banque : on glisse sur la courbe pour lire un autre jour. */
export default function TreasuryTile({ state, data }: { state: TileState; data: HomeTreasury }) {
  const { t } = useI18n()
  const chart = useMemo(() => buildChart(data), [data])
  const [picked, setPicked] = useState<number | null>(null)
  const index = picked ?? chart.today
  const stop = chart.stops[index]!
  const receipts = data.expected?.receipts
  const last = chart.stops[chart.stops.length - 1]!
  const forecast = receipts?.length
    ? t('home.bento.bank.forecast', { amount: euros(last.balance), date: day(receipts[receipts.length - 1]!.date) })
    : t(receipts ? 'home.bento.bank.noForecast' : 'home.bento.bank.hiddenForecast')

  if (state === 'mini')
    return (
      <>
        <h2>{t('home.bento.bank.now')}</h2>
        <p className="bt-huge bt-figure">{euros(data.balance)}</p>
        <TreasuryLine chart={chart} />
      </>
    )

  const heading =
    index === chart.today
      ? t('home.bento.bank.now')
      : t(stop.forecast ? 'home.bento.bank.expectedOn' : 'home.bento.bank.on', { date: day(stop.date) })
  const read = (event: PointerEvent<HTMLDivElement>) => {
    if (event.type === 'pointermove' && event.pointerType !== 'mouse' && !event.buttons) return
    const box = event.currentTarget.getBoundingClientRect()
    setPicked(nearestStop(chart.stops, (event.clientX - box.left) / box.width))
  }
  const onKeyDown = (event: KeyboardEvent) => {
    const target = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: chart.stops.length - 1 }[event.key]
    if (target === undefined) return
    event.preventDefault()
    setPicked(Math.max(0, Math.min(chart.stops.length - 1, target)))
  }

  return (
    <>
      <div className="bt-stage">
        <TreasuryCurve chart={chart} cursor={stop.x} />
        <div
          className="bt-reader"
          role="slider"
          tabIndex={0}
          aria-label={t('home.bento.bank.read')}
          aria-valuemin={0}
          aria-valuemax={chart.stops.length - 1}
          aria-valuenow={index}
          aria-valuetext={`${heading}, ${euros(stop.balance)}`}
          onPointerDown={read}
          onPointerMove={read}
          onPointerLeave={(event) => event.pointerType === 'mouse' && setPicked(null)}
          onKeyDown={onKeyDown}
        />
        <div className="bt-caption">
          <h2>{heading}</h2>
          <p className="bt-huge bt-figure">{euros(stop.balance)}</p>
          <p className="bt-dim">{forecast}</p>
        </div>
      </div>
      {state === 'open' && (
        <>
          <div className="bt-cols bt-scroll">
            <section>
              <h3>{t('home.bento.bank.movements')}</h3>
              {data.movements.length ? (
                <BentoList
                  rows={data.movements.map((movement) => ({
                    id: movement.id,
                    title: movement.label,
                    detail: day(movement.date),
                    value: formatMoney(movement.amount, 'EUR', { signDisplay: 'exceptZero' }),
                    tone: movement.amount > 0 ? 'sky' : undefined,
                  }))}
                />
              ) : (
                <p className="bt-note">{t('home.bento.bank.noMovement')}</p>
              )}
            </section>
            <section>
              <h3>{t('home.bento.bank.coming')}</h3>
              {receipts?.length ? (
                <BentoList
                  rows={receipts.map((receipt) => ({
                    id: receipt.id,
                    title: receipt.label,
                    detail: day(receipt.date),
                    value: formatMoney(receipt.amount),
                  }))}
                />
              ) : (
                <p className="bt-note">{forecast}</p>
              )}
            </section>
          </div>
          <div className="bt-actions">
            <Link className="bt-btn bt-btn--main" to="/admin/comptabilite">
              {t('home.bento.bank.open')}
            </Link>
            <Link className="bt-btn" to="/admin/comptabilite/tva">
              {t('home.bento.bank.vat')}
            </Link>
          </div>
        </>
      )}
    </>
  )
}
