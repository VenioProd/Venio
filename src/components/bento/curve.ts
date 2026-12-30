/** Point d'une courbe : abscisse et hauteur de 0 à 1. `linear` : palier droit au lieu d'un passage adouci. */
export interface CurvePoint {
  x: number
  h: number
  linear?: boolean
}

/** Hauteur de la courbe en `x`, adoucie entre deux points. */
export function heightAt(points: CurvePoint[], x: number): number {
  if (points.length === 0) return 0
  let i = 1
  while (i < points.length - 1 && points[i]!.x < x) i++
  const a = points[i - 1]!
  const b = points[i] ?? a
  const t = Math.max(0, Math.min(1, (x - a.x) / (b.x - a.x || 1)))
  return a.h + (b.h - a.h) * (b.linear ? t : t * t * (3 - 2 * t))
}
