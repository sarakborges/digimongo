import { selectDungeonPois } from '../lib/select-dungeon-pois.mjs'
import assert from 'node:assert/strict'
import test from 'node:test'

function createPois(count, dungeonCellId = 'dungeon-cell') {
  return Array.from({ length: count }, (_, index) => ({
    id: dungeonCellId + '-poi-' + index,
    poiCellId: dungeonCellId + '-poi-cell-' + index,
    dungeonCellId
  }))
}

test('uses one representative per L17 cell before counting dungeons', () => {
  const pois = [
    ...createPois(1),
    {
      id: 'another-poi-in-same-cell',
      poiCellId: 'dungeon-cell-poi-cell-0',
      dungeonCellId: 'dungeon-cell'
    }
  ]

  const result = selectDungeonPois(pois)

  assert.equal(result.eligiblePoiCount, 1)
  assert.equal(result.dungeons.length, 0)
})

test(
  'creates one, two, and three dungeons at the 2, 6, and 20 POI thresholds',
  () => {
    assert.equal(selectDungeonPois(createPois(1)).dungeons.length, 0)
    assert.equal(selectDungeonPois(createPois(2)).dungeons.length, 1)
    assert.equal(selectDungeonPois(createPois(5)).dungeons.length, 1)
    assert.equal(selectDungeonPois(createPois(6)).dungeons.length, 2)
    assert.equal(selectDungeonPois(createPois(19)).dungeons.length, 2)
    assert.equal(selectDungeonPois(createPois(20)).dungeons.length, 3)
    assert.equal(selectDungeonPois(createPois(50)).dungeons.length, 3)
  }
)

test('keeps dungeon anchors in distinct L17 cells', () => {
  const result = selectDungeonPois(createPois(20))
  const poiCellIds = result.dungeons.map(({ poiCellId }) => poiCellId)

  assert.equal(new Set(poiCellIds).size, result.dungeons.length)
})

test('produces the same anchors regardless of POI input order', () => {
  const pois = createPois(24)
  const first = selectDungeonPois(pois).dungeons.map(({ id }) => id)
  const reversedPois = [...pois].reverse()
  const second = selectDungeonPois(reversedPois).dungeons.map(({ id }) => id)

  assert.deepEqual(first, second)
})

test('evaluates each L14 cell independently', () => {
  const pois = [...createPois(6, 'cell-a'), ...createPois(2, 'cell-b')]
  const result = selectDungeonPois(pois)

  assert.equal(result.l14CellCount, 2)
  assert.equal(result.dungeons.length, 3)
})
