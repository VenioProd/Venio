import { describe, expect, it } from 'vitest'
import { layoutTiles, type TileId, type TileSlot } from './layout'

const all: TileId[] = ['agenda', 'actions', 'encaisser', 'compter', 'vendre', 'produire', 'clients']
const area = (slots: Partial<Record<TileId, TileSlot>>) =>
  Object.values(slots).reduce((sum, slot) => sum + slot.w * slot.h, 0)

describe('layoutTiles', () => {
  it.each([
    ['toutes', all],
    ['sans argent', ['agenda', 'actions', 'vendre', 'produire', 'reperes']],
    ['deux domaines', ['agenda', 'actions', 'encaisser', 'compter', 'produire']],
    ['un domaine', ['agenda', 'actions', 'reperes']],
    ['aucun domaine', ['agenda', 'actions']],
  ] as [string, TileId[]][])('remplit la grille sans trou ni chevauchement : %s', (_name, ids) => {
    for (const open of [null, ...ids]) {
      const slots = layoutTiles(ids, open)
      expect(Object.keys(slots).sort()).toEqual([...ids].sort())
      expect(area(slots)).toBeCloseTo(72)
    }
  })

  it('agrandit la tuile demandée et réduit les autres', () => {
    const slots = layoutTiles(all, 'compter')
    expect(slots.compter).toEqual({ x: 0, y: 0, w: 8, h: 6, state: 'open' })
    expect(slots.agenda?.state).toBe('mini')
  })

  it('ignore une tuile ouverte que le rôle ne voit pas', () => {
    expect(layoutTiles(['agenda', 'actions'], 'compter').agenda?.state).toBe('base')
  })
})
