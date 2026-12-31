import { useEffect, useRef, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import { usePortalStyle } from '../../context/ThemeContext'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { drawDial, type DialTick } from './dial'

const TAU = Math.PI * 2
const TURN_MS = 420
/** Au-delà, les repères de la molette ne se distinguent plus. */
export const MAX_DIAL_ENTRIES = 24

export type DialTone = 'late' | 'today' | 'later' | 'review'
export const DIAL_RGB: Record<DialTone, [number, number, number]> = {
  late: [255, 150, 80],
  today: [74, 190, 255],
  later: [116, 128, 143],
  review: [169, 139, 255],
}

/** Trois traits par fiche, celui du milieu plus long. */
const ticksOf = (tones: DialTone[], step: number): DialTick[] =>
  tones.flatMap((tone, i) =>
    [-1, 0, 1].map((side) => ({
      angle: i * step + side * 0.08 * Math.min(1, step / 0.35),
      length: tone === 'later' ? 0.45 : side ? 0.72 : 1,
      rgb: DIAL_RGB[tone],
      glow: tone === 'later' ? 0.6 : 1,
    })),
  )

function Face({ tones, index, turns }: { tones: DialTone[]; index: number; turns: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const angle = useRef(0)
  const step = TAU / Math.max(1, tones.length)
  const still = useMediaQuery('(prefers-reduced-motion: reduce)')
  const steel = usePortalStyle() === 'platine'
  // Une chaîne, pour ne redessiner que si les repères changent vraiment.
  const key = tones.join()

  useEffect(() => {
    const canvas = ref.current!
    const list = key ? (key.split(',') as DialTone[]) : []
    const ticks = ticksOf(list, step)
    const paint = () =>
      drawDial(canvas, {
        rotation: angle.current,
        step: TAU / 90,
        ticks,
        steel,
        words: list.map((_, i) => ({ angle: i * step, text: String(i + 1), active: i === index })),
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
  }, [key, index, step, still, turns, steel])

  return <canvas ref={ref} aria-hidden="true" />
}

/** Flèches du clavier : une fiche en avant ou en arrière. */
export function dialKeyStep(event: KeyboardEvent): number {
  return { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key] ?? 0
}

interface LeadDialProps {
  tones: DialTone[]
  index: number
  /** Sans cette fonction, la molette est une image fixe. */
  onMove?: (by: number) => void
  children: ReactNode
}

/** Molette : un repère par fiche, la fiche choisie passe sous l'aiguille. Se tourne à la souris ou au doigt. */
export default function LeadDial({ tones, index, onMove, children }: LeadDialProps) {
  const turns = Boolean(onMove) && tones.length > 1
  const grip = useRef<{ angle: number; travel: number } | null>(null)
  const angleOf = (event: PointerEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    return Math.atan2(event.clientY - box.top - box.height / 2, event.clientX - box.left - box.width / 2)
  }
  const hold = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId)
    grip.current = { angle: angleOf(event), travel: 0 }
  }
  /** Un cran franchi, une fiche passée. */
  const turn = (event: PointerEvent<HTMLElement>) => {
    if (!grip.current) return
    const angle = angleOf(event)
    const delta = ((((angle - grip.current.angle + Math.PI) % TAU) + TAU) % TAU) - Math.PI
    const travel = grip.current.travel + delta
    const notches = Math.trunc(travel / (TAU / tones.length))
    grip.current = { angle, travel: travel - (notches * TAU) / tones.length }
    if (notches) onMove?.(-notches)
  }
  const release = () => {
    grip.current = null
  }
  return (
    <div
      className="bt-dial"
      data-turns={turns || undefined}
      {...(turns ? { onPointerDown: hold, onPointerMove: turn, onPointerUp: release, onPointerCancel: release } : {})}
    >
      <Face tones={tones} index={index} turns={turns} />
      <p>{children}</p>
    </div>
  )
}
