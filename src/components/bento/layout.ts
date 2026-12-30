export type TileId = 'agenda' | 'actions' | 'encaisser' | 'compter' | 'vendre' | 'produire' | 'clients' | 'reperes'
export const TILE_IDS: TileId[] = [
  'agenda',
  'actions',
  'encaisser',
  'compter',
  'vendre',
  'produire',
  'clients',
  'reperes',
]
export type TileState = 'base' | 'mini' | 'open'
/** Place d'une tuile sur la grille de 12 colonnes et 6 rangées. */
export interface TileSlot {
  x: number
  y: number
  w: number
  h: number
  state: TileState
}

type Box = [x: number, y: number, w: number, h: number]
const LOWER: Record<number, Box[]> = {
  1: [[0, 2, 12, 4]],
  2: [
    [0, 2, 7, 4],
    [7, 2, 5, 4],
  ],
  3: [
    [0, 2, 5, 4],
    [5, 2, 4, 4],
    [9, 2, 3, 4],
  ],
  4: [
    [0, 2, 5, 4],
    [5, 2, 4, 4],
    [9, 2, 3, 2],
    [9, 4, 3, 2],
  ],
}

/**
 * Place les tuiles autorisées. Rien d'ouvert : date, action du moment et argent
 * à recevoir en haut, domaines dessous. Une tuile ouverte occupe huit colonnes,
 * les autres se rangent à sa droite.
 */
export function layoutTiles(ids: TileId[], open: TileId | null): Partial<Record<TileId, TileSlot>> {
  const slots: Partial<Record<TileId, TileSlot>> = {}
  const put = (id: TileId, [x, y, w, h]: Box, state: TileState) => (slots[id] = { x, y, w, h, state })
  if (open && ids.includes(open)) {
    put(open, [0, 0, 8, 6], 'open')
    const rest = ids.filter((id) => id !== open)
    const height = 6 / Math.max(1, Math.ceil(rest.length / 2))
    rest.forEach((id, i) => {
      const alone = i === rest.length - 1 && i % 2 === 0
      put(id, [8 + (i % 2) * 2, Math.floor(i / 2) * height, alone ? 4 : 2, height], 'mini')
    })
    return slots
  }
  const lower = ids.filter((id) => !['agenda', 'actions', 'encaisser'].includes(id)).slice(0, 4)
  const top = lower.length ? 2 : 6
  put('agenda', [0, 0, 5, top], 'base')
  put('actions', [5, 0, ids.includes('encaisser') ? 4 : 7, top], 'base')
  if (ids.includes('encaisser')) put('encaisser', [9, 0, 3, top], 'base')
  lower.forEach((id, i) => put(id, LOWER[lower.length]![i]!, 'base'))
  return slots
}
