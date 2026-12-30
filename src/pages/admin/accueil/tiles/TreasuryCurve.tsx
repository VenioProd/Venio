import { useEffect, useId, useRef } from 'react'
import { Aurore } from '../../../../components/bento/aurore'
import { heightAt } from '../../../../components/bento/curve'
import { useTheme } from '../../../../context/ThemeContext'
import { FLOOR, TODAY, type TreasuryChart } from './treasury'

const SAMPLES = 160

/** Tracés de la version dessinée (thème clair et tuile réduite). */
function paths({ curve }: TreasuryChart) {
  const at = (x: number) =>
    `${(x * 1000).toFixed(1)} ${(1000 * (1 - FLOOR - heightAt(curve, x) * (1 - FLOOR))).toFixed(1)}`
  const line = (from: number, to: number) =>
    'M' + Array.from({ length: SAMPLES + 1 }, (_, i) => at(from + ((to - from) * i) / SAMPLES)).join('L')
  return { past: line(0, TODAY), forecast: line(TODAY, 1) }
}

export function TreasuryLine({ chart, cursor }: { chart: TreasuryChart; cursor?: number }) {
  const gradient = useId()
  const { past, forecast } = paths(chart)
  return (
    <svg
      className="bt-curve"
      viewBox={cursor === undefined ? '0 380 1000 560' : '0 0 1000 1000'}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {cursor !== undefined && (
        <>
          <defs>
            <linearGradient id={gradient} x1="0" y1="0" x2="0" y2="1">
              <stop offset=".3" stopColor="var(--primary)" stopOpacity=".42" />
              <stop offset="1" stopColor="var(--primary)" stopOpacity=".03" />
            </linearGradient>
          </defs>
          <path d={`${past}L${TODAY * 1000} 1000L0 1000Z`} fill={`url(#${gradient})`} />
          {chart.bars.map((bar) => (
            <path key={bar.x} className="bt-curve-bar" d={`M${bar.x * 1000} 1000V${1000 - bar.h * 1000}`} />
          ))}
          <path
            className="bt-curve-cursor"
            d={`M${cursor * 1000} 1000V${1000 * (1 - FLOOR - heightAt(chart.curve, cursor) * (1 - FLOOR))}`}
          />
        </>
      )}
      <path className="bt-curve-past" d={past} />
      <path className="bt-curve-forecast" d={forecast} />
    </svg>
  )
}

function Curtain({ chart, cursor }: { chart: TreasuryChart; cursor: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const scene = useRef<Aurore | null>(null)
  const latest = useRef(cursor)
  latest.current = cursor

  useEffect(() => {
    const canvas = ref.current!
    const aurore = new Aurore(canvas, { points: chart.curve, bars: chart.bars, today: TODAY, floor: FLOOR })
    scene.current = aurore
    const paint = () => aurore.render(latest.current, 0)
    paint()
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(paint)
    observer?.observe(canvas)
    return () => {
      observer?.disconnect()
      aurore.dispose()
    }
  }, [chart])
  useEffect(() => scene.current?.render(cursor, 0), [cursor])

  return <canvas ref={ref} className="bt-curve" aria-hidden="true" />
}

/** Trésorerie dessinée : rideau de lumière en sombre, aire simple en clair. */
export default function TreasuryCurve(props: { chart: TreasuryChart; cursor: number }) {
  const { theme } = useTheme()
  return theme === 'dark' ? <Curtain {...props} /> : <TreasuryLine {...props} />
}
