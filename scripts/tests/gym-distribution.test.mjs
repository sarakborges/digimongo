import assert from 'node:assert/strict'
import test from 'node:test'

import { selectGymPois } from '../lib/select-gym-pois.mjs'

function createPois(count, gymCellId = 'gym-cell') {
  return Array.from({ length: count }, (_, index) => ({
    id: gymCellId + '-poi-' + index,
    poiCellId: gymCellId + '-poi-cell-' + index,
    gymCellId
  }))
}

test('uses one representative per L17 cell before counting gyms', () => {
  const pois = [
    ...createPois(1),
    {
      id: 'another-poi-in-same-cell',
      poiCellId: 'gym-cell-poi-cell-0',
      gymCellId: 'gym-cell'
    }
  ]

  const result = selectGymPois(pois)

  assert.equal(result.eligiblePoiCount, 1)
  assert.equal(result.gyms.length, 0)
})

test(
  'creates one, two, and three gyms at the 2, 6, and 20 POI thresholds',
  () => {
    assert.equal(selectGymPois(createPois(1)).gyms.length, 0)
    assert.equal(selectGymPois(createPois(2)).gyms.length, 1)
    assert.equal(selectGymPois(createPois(5)).gyms.length, 1)
    assert.equal(selectGymPois(createPois(6)).gyms.length, 2)
    assert.equal(selectGymPois(createPois(19)).gyms.length, 2)
    assert.equal(selectGymPois(createPois(20)).gyms.length, 3)
    assert.equal(selectGymPois(createPois(50)).gyms.length, 3)
  }
)

test('keeps gym anchors in distinct L17 cells', () => {
  const result = selectGymPois(createPois(20))
  const poiCellIds = result.gyms.map(({ poiCellId }) => poiCellId)

  assert.equal(new Set(poiCellIds).size, result.gyms.length)
})

test('produces the same anchors regardless of POI input order', () => {
  const pois = createPois(24)
  const first = selectGymPois(pois).gyms.map(({ id }) => id)
  const second = selectGymPois([...pois].reverse()).gyms.map(({ id }) => id)

  assert.deepEqual(first, second)
})

test('evaluates each L14 cell independently', () => {
  const pois = [...createPois(6, 'cell-a'), ...createPois(2, 'cell-b')]
  const result = selectGymPois(pois)

  assert.equal(result.gymCellCount, 2)
  assert.equal(result.gyms.length, 3)
})
