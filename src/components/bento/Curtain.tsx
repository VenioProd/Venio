import { useEffect, useRef } from 'react'
import { Aurore } from './aurore'
import { FLOOR, type TreasuryChart } from './treasuryChart'

interface CurtainProps {
  chart: TreasuryChart
  cursor: number
  /** Part basse occupée par le reflet. */
  floor?: number
}

/** Rideau de lumière dont la hauteur est la donnée ; violet au-delà d'aujourd'hui. */
export default function Curtain({ chart, cursor, floor = FLOOR }: CurtainProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  const scene = useRef<Aurore | null>(null)
  const latest = useRef(cursor)
  latest.current = cursor

  useEffect(() => {
    const canvas = ref.current!
    const today = chart.stops[chart.today]!.x
    const aurore = new Aurore(canvas, { points: chart.curve, bars: chart.bars, today, floor })
    scene.current = aurore
    const paint = () => aurore.render(latest.current, 0)
    paint()
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(paint)
    observer?.observe(canvas)
    return () => {
      observer?.disconnect()
      aurore.dispose()
    }
  }, [chart, floor])
  useEffect(() => scene.current?.render(cursor, 0), [cursor])

  return <canvas ref={ref} className="bt-curve" aria-hidden="true" />
}
