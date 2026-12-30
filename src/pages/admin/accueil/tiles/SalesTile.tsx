import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import BentoList from '../../../../components/bento/BentoList'
import { drawDial, type DialTick } from '../../../../components/bento/dial'
import type { TileState } from '../../../../components/bento/layout'
import { useI18n } from '../../../../context/I18nContext'
import { formatDate, formatMoney, formatNumber } from '../../../../i18n/format'
import { CRM_PATHS } from '../../../../lib/crmNavigation'
import type { Lead, WorklistResponse } from '../../../../types/crm.types'
import { useMediaQuery } from '../hooks'

const TAU = Math.PI * 2
/** Au-delà, les repères de la molette ne se distinguent plus. */
const MAX_LEADS = 24
const TURN_MS = 420
type Group = 'overdue' | 'today' | 'upcoming'
const RGB: Record<Group, [number, number, number]> = {
  overdue: [255, 150, 80],
  today: [74, 190, 255],
  upcoming: [116, 128, 143],
}
interface Entry {
  lead: Lead
  group: Group
}

/** Trois traits par fiche, celle du milieu plus longue. */
const ticksOf = (entries: Entry[], step: number): DialTick[] =>
  entries.flatMap(({ group }, i) =>
    [-1, 0, 1].map((side) => ({
      angle: i * step + side * 0.08 * Math.min(1, step / 0.35),
      length: group === 'upcoming' ? 0.45 : side ? 0.72 : 1,
      rgb: RGB[group],
      glow: group === 'upcoming' ? 0.6 : 1,
    })),
  )

function Dial({ entries, index, turns }: { entries: Entry[]; index: number; turns: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const angle = useRef(0)
  const step = TAU / Math.max(1, entries.length)
  const still = useMediaQuery('(prefers-reduced-motion: reduce)')

  useEffect(() => {
    const canvas = ref.current!
    const ticks = ticksOf(entries, step)
    const paint = () =>
      drawDial(canvas, {
        rotation: angle.current,
        step: TAU / 90,
        ticks,
        words: entries.map((_, i) => ({ angle: i * step, text: String(i + 1), active: i === index })),
      })
    const from = angle.current
    // Par le plus court chemin, pour que la dernière fiche ramène à la première sans faire le tour.
    const wanted = -index * step
    const delta = ((((wanted - from + Math.PI) % TAU) + TAU) % TAU) - Math.PI
    const started = performance.now()
    let frame = 0
    const turn = (now: number) => {
      const p = still ? 1 : Math.min(1, (now - started) / TURN_MS)
      angle.current = from + delta * (1 - Math.pow(1 - p, 3))
      paint()
      if (p < 1) frame = requestAnimationFrame(turn)
    }
    if (turns && Math.abs(delta) > 1e-3) frame = requestAnimationFrame(turn)
    else paint()
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(paint)
    observer?.observe(canvas)
    void document.fonts?.load('600 20px "Mona Sans"').then(paint)
    return () => {
      cancelAnimationFrame(frame)
      observer?.disconnect()
    }
  }, [entries, index, step, still, turns])

  return <canvas ref={ref} aria-hidden="true" />
}

interface SalesTileProps {
  state: TileState
  data: WorklistResponse
  /** Valeur du pipeline ; `null` sans le droit ou en cas d'échec. */
  pipeline: number | null
  canCall: boolean
  onOpen: () => void
}

/** Prospects à relancer : un repère par fiche, la fiche choisie passe sous l'aiguille. */
export default function SalesTile({ state, data, pipeline, canCall, onOpen }: SalesTileProps) {
  const { t } = useI18n()
  const [index, setIndex] = useState(0)
  const { counts, groups } = data
  const due = counts.overdue + counts.today
  const entries = useMemo<Entry[]>(
    () =>
      (['overdue', 'today', 'upcoming'] as Group[])
        .flatMap((group) => groups[group].map((lead) => ({ lead, group })))
        .slice(0, MAX_LEADS),
    [groups],
  )
  const note = counts.overdue
    ? t('home.bento.sales.late', { count: counts.overdue })
    : t('home.bento.sales.upcoming', { count: counts.upcoming })

  const open = state === 'open'
  const current = entries[Math.min(index, entries.length - 1)]
  const move = (by: number) => setIndex((i) => (((i + by) % entries.length) + entries.length) % entries.length)
  const onKeyDown = (event: KeyboardEvent) => {
    const by = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key]
    if (!by || !entries.length) return
    event.preventDefault()
    move(by)
  }
  /** Tourner la molette à la souris ou au doigt : un cran franchi, une fiche passée. */
  const grip = useRef<{ angle: number; travel: number } | null>(null)
  const angleOf = (event: PointerEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    return Math.atan2(event.clientY - box.top - box.height / 2, event.clientX - box.left - box.width / 2)
  }
  const hold = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId)
    grip.current = { angle: angleOf(event), travel: 0 }
  }
  const turn = (event: PointerEvent<HTMLElement>) => {
    if (!grip.current) return
    const angle = angleOf(event)
    const delta = ((((angle - grip.current.angle + Math.PI) % TAU) + TAU) % TAU) - Math.PI
    const travel = grip.current.travel + delta
    const notches = Math.trunc(travel / (TAU / entries.length))
    grip.current = { angle, travel: travel - (notches * TAU) / entries.length }
    if (notches) move(-notches)
  }
  const release = () => {
    grip.current = null
  }
  const dial = (
    <div
      className="bt-dial"
      data-turns={(open && entries.length > 1) || undefined}
      {...(open && entries.length > 1
        ? { onPointerDown: hold, onPointerMove: turn, onPointerUp: release, onPointerCancel: release }
        : {})}
    >
      <Dial entries={entries} index={open ? index : 0} turns={open} />
      <p>
        <b className="bt-huge">{open && entries.length ? `${index + 1}/${entries.length}` : formatNumber(due)}</b>
        {state === 'base' && <span>{t('home.bento.sales.toCall')}</span>}
      </p>
    </div>
  )

  if (state === 'mini')
    return (
      <>
        <h2>{t('home.bento.sales.short')}</h2>
        {dial}
      </>
    )
  if (!open)
    return (
      <>
        <h2>{t('home.bento.sales.title')}</h2>
        {dial}
        <div className="bt-actions bt-actions--split">
          <span className="bt-dim">{note}</span>
          {entries.length > 0 && (
            <button type="button" className="bt-btn" onClick={onOpen}>
              {t('home.bento.sales.start')}
            </button>
          )}
        </div>
      </>
    )

  return (
    <>
      <h2>{t('home.bento.sales.title')}</h2>
      {current ? (
        <div className="bt-split" onKeyDown={onKeyDown}>
          {dial}
          <div className="bt-lead-card" aria-live="polite">
            <p className="bt-huge bt-name">{current.lead.company || current.lead.contactName}</p>
            <p className="bt-dim">
              {[current.lead.contactName, current.lead.contactPhone].filter(Boolean).join(', ') ||
                t('home.bento.sales.noContact')}
            </p>
            <p className="bt-say">
              {current.lead.nextActionLabel || t(`home.bento.sales.group.${current.group}`)}
              {current.lead.nextActionAt && (
                <small>
                  {formatDate(current.lead.nextActionAt, { weekday: 'long', day: 'numeric', month: 'long' })}
                </small>
              )}
            </p>
            {current.lead.lastComment?.body && <p className="bt-dim bt-clamp">{current.lead.lastComment.body}</p>}
            <div className="bt-actions">
              <Link className="bt-btn bt-btn--main" to={CRM_PATHS.lead(current.lead._id)}>
                {t('home.bento.sales.openLead')}
              </Link>
              <button
                type="button"
                className="bt-btn bt-btn--icon"
                aria-label={t('home.bento.sales.previous')}
                onClick={() => move(-1)}
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="bt-btn bt-btn--icon"
                aria-label={t('home.bento.sales.next')}
                onClick={() => move(1)}
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <p className="bt-note">{t('home.bento.sales.empty')}</p>
      )}
      <div className="bt-scroll">
        <BentoList
          label={t('home.bento.sales.list')}
          rows={entries.map(({ lead, group }, i) => ({
            id: lead._id,
            title: lead.company || lead.contactName || '',
            detail: lead.nextActionLabel,
            value: lead.nextActionAt
              ? formatDate(lead.nextActionAt, { day: 'numeric', month: 'short' })
              : t(`home.bento.sales.group.${group}`),
            tone: group === 'overdue' ? 'alert' : group === 'today' ? 'sky' : 'quiet',
            onSelect: () => setIndex(i),
            selected: i === index,
          }))}
        />
      </div>
      <div className="bt-actions bt-actions--split">
        <span className="bt-row">
          {canCall && (
            <Link className="bt-btn" to={CRM_PATHS.poste}>
              {t('home.bento.sales.desk')}
            </Link>
          )}
          <Link className="bt-btn" to={CRM_PATHS.pipeline}>
            {t('home.bento.sales.pipelineLink')}
          </Link>
        </span>
        {pipeline !== null && (
          <span className="bt-dim">
            {t('home.bento.sales.pipeline', { amount: formatMoney(pipeline, 'EUR', { maximumFractionDigits: 0 }) })}
          </span>
        )}
      </div>
    </>
  )
}
