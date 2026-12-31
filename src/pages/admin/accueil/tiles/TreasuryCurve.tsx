import { useId } from 'react'
import Curtain from '../../../../components/bento/Curtain'
import { heightAt } from '../../../../components/bento/curve'
import { FLOOR, TODAY, type TreasuryChart } from '../../../../components/bento/treasuryChart'
import { useTheme } from '../../../../context/ThemeContext'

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

/** Trésorerie dessinée : rideau de lumière en sombre, aire simple en clair. */
export default function TreasuryCurve(props: { chart: TreasuryChart; cursor: number }) {
  const { theme } = useTheme()
  return theme === 'dark' ? <Curtain {...props} /> : <TreasuryLine {...props} />
}
