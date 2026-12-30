export type Segment = 'full' | 'current' | 'late' | 'empty'

/** Segments pleins d'un avancement de 0 à 100 ; le segment entamé porte l'état du moment. */
export function progressSegments(progress: number, late: boolean, count = 5): Segment[] {
  const done = Math.floor((Math.max(0, Math.min(100, progress)) / 100) * count)
  return Array.from({ length: count }, (_, i) => {
    if (i < done) return 'full'
    if (i === done) return late ? 'late' : 'current'
    return 'empty'
  })
}

/** Colonne (ou barre) de verre en segments éclairés. Décorative : la valeur est toujours écrite à côté. */
export default function GlassColumn({ segments, flat = false }: { segments: Segment[]; flat?: boolean }) {
  return (
    <span className={`bt-glass${flat ? ' bt-glass--flat' : ''}`} aria-hidden="true">
      {segments.map((segment, i) => (
        <i key={i} data-s={segment} />
      ))}
    </span>
  )
}
