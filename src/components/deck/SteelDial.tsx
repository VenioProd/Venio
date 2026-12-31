import { useEffect, useMemo, useRef, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import { DIAL_RGB } from '../bento/LeadDial'
import { drawDial, type DialTick } from '../bento/dial'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { shortest, stopUnder, type Stop } from './stops'
import type { DeckDomain } from './types'

const TAU = Math.PI * 2
const STIFFNESS = 170
const DAMPING = 21
/** Au-dessous, le geste est un clic : le cran visé vient sous l'aiguille. */
const CLICK_TRAVEL = 0.03

interface SteelDialProps {
  domains: DeckDomain[]
  stops: Stop[]
  selected: number
  onSelect: (stop: number) => void
  label: string
  valueText: string
  children: ReactNode
}

/** Grande molette d'acier : un mot gravé par domaine, un trait allumé par chose en attente. */
export default function SteelDial(props: SteelDialProps) {
  const { domains, stops, selected, onSelect, label, valueText, children } = props
  const canvas = useRef<HTMLCanvasElement>(null)
  const rotation = useRef(-(stops[selected]?.angle ?? 0))
  const speed = useRef(0)
  const grip = useRef<{ angle: number; travel: number; speed: number } | null>(null)
  const still = useMediaQuery('(prefers-reduced-motion: reduce)')

  const ticks = useMemo<DialTick[]>(
    () =>
      stops.flatMap(({ angle, entry }) =>
        entry
          ? [-1, 0, 1].map((side) => ({
              angle: angle + side * 0.026,
              length: entry.tone === 'later' ? 0.5 : side ? 0.66 : 1,
              rgb: DIAL_RGB[entry.tone],
              glow: entry.tone === 'later' ? 0.75 : 1,
            }))
          : [],
      ),
    [stops],
  )
  const current = stops[selected]
  const scene = useRef(() => {})
  scene.current = () => {
    if (!canvas.current) return
    const sector = TAU / Math.max(1, domains.length)
    drawDial(canvas.current, {
      rotation: rotation.current,
      step: TAU / 120,
      ticks,
      steel: true,
      wordSize: 0.054,
      words: domains.map(({ word }, i) => ({ angle: i * sector, text: word, active: i === current?.domain })),
    })
  }

  const angle = current?.angle ?? 0
  useEffect(() => {
    // Pendant le geste, c'est la main qui tourne la molette.
    if (grip.current) return scene.current()
    const target = rotation.current + shortest(-angle - rotation.current)
    if (still || Math.abs(target - rotation.current) < 1e-3) {
      rotation.current = target
      return scene.current()
    }
    let last = performance.now()
    let frame = 0
    const turn = (now: number) => {
      const dt = Math.min(0.03, (now - last) / 1000 || 0.016)
      last = now
      speed.current += ((target - rotation.current) * STIFFNESS - speed.current * DAMPING) * dt
      rotation.current += speed.current * dt
      if (Math.abs(target - rotation.current) < 6e-4 && Math.abs(speed.current) < 0.01) {
        rotation.current = target
        speed.current = 0
        return scene.current()
      }
      scene.current()
      frame = requestAnimationFrame(turn)
    }
    frame = requestAnimationFrame(turn)
    return () => cancelAnimationFrame(frame)
  }, [angle, ticks, domains, still])

  useEffect(() => {
    const paint = () => scene.current()
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(paint)
    if (canvas.current) observer?.observe(canvas.current)
    void document.fonts?.load('600 20px "Mona Sans"').then(paint)
    return () => observer?.disconnect()
  }, [])

  const angleOf = (event: PointerEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    return Math.atan2(event.clientY - box.top - box.height / 2, event.clientX - box.left - box.width / 2)
  }
  const hold = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId)
    grip.current = { angle: angleOf(event), travel: 0, speed: 0 }
  }
  const turn = (event: PointerEvent<HTMLElement>) => {
    const held = grip.current
    if (!held) return
    const next = angleOf(event)
    const delta = shortest(next - held.angle)
    grip.current = { angle: next, travel: held.travel + Math.abs(delta), speed: delta * 60 }
    rotation.current += delta
    scene.current()
    const under = stopUnder(stops, rotation.current)
    if (under !== selected) onSelect(under)
  }
  const release = (event: PointerEvent<HTMLElement>) => {
    const held = grip.current
    if (!held) return
    grip.current = null
    // Un geste annulé est un défilement de la page, pas un clic.
    if (event.type !== 'pointercancel' && held.travel < CLICK_TRAVEL) {
      onSelect(stopUnder(stops, -(angleOf(event) + Math.PI / 2 - rotation.current)))
      return
    }
    speed.current = Math.max(-6, Math.min(6, held.speed))
    // Le cran sous l'aiguille est déjà choisi : la molette se cale dessus.
    const from = rotation.current
    const target = from + shortest(-angle - from)
    if (still) {
      rotation.current = target
      return scene.current()
    }
    const started = performance.now()
    const settle = (now: number) => {
      if (grip.current) return
      const p = Math.min(1, (now - started) / 220)
      rotation.current = from + (target - from) * (1 - Math.pow(1 - p, 3))
      scene.current()
      if (p < 1) requestAnimationFrame(settle)
      else speed.current = 0
    }
    requestAnimationFrame(settle)
  }

  const onKeyDown = (event: KeyboardEvent) => {
    const count = stops.length
    const domain = current?.domain ?? 0
    const jump = (by: number) => {
      const wanted = (domain + by + domains.length) % domains.length
      return stops.findIndex((stop) => stop.domain === wanted)
    }
    const next = {
      ArrowRight: () => (selected + 1) % count,
      ArrowDown: () => (selected + 1) % count,
      ArrowLeft: () => (selected - 1 + count) % count,
      ArrowUp: () => (selected - 1 + count) % count,
      PageDown: () => jump(1),
      PageUp: () => jump(-1),
      Home: () => 0,
      End: () => count - 1,
    }[event.key]
    if (!next) return
    event.preventDefault()
    onSelect(next())
  }

  return (
    <div className="pt-molette">
      <canvas ref={canvas} aria-hidden="true" />
      <div
        className="pt-prise"
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={1}
        aria-valuemax={stops.length}
        aria-valuenow={selected + 1}
        aria-valuetext={valueText}
        onPointerDown={hold}
        onPointerMove={turn}
        onPointerUp={release}
        onPointerCancel={release}
        onKeyDown={onKeyDown}
      />
      <p className="pt-puits">{children}</p>
    </div>
  )
}
