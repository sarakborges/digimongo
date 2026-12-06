import { S2_LEVELS, getS2CellTokens } from '../lib/get-s2-cell-tokens.mjs'
import assert from 'node:assert/strict'
import test from 'node:test'
import { S2CellId } from 'nodes2ts'

test('resolves known coordinates to their S2 L17 and L14 cells', () => {
  const cells = getS2CellTokens(-89.00046010687345, -179.03095339620606)

  assert.equal(cells.poiCellId, 'a555f6150c')
  assert.equal(cells.dungeonCellId, 'a555f615')
})

test('keeps the dungeon cell as the L14 parent of the POI cell', () => {
  const cells = getS2CellTokens(-89.00046010687345, -179.03095339620606)
  const poiCell = S2CellId.fromToken(cells.poiCellId)

  assert.equal(poiCell.level(), S2_LEVELS.poi)
  assert.equal(
    poiCell.parentL(S2_LEVELS.dungeon).toToken(),
    cells.dungeonCellId
  )
})

test('rejects invalid latitude and longitude values', () => {
  assert.throws(() => getS2CellTokens(-91, 0), /Invalid coordinates/)
  assert.throws(() => getS2CellTokens(0, 181), /Invalid coordinates/)
  assert.throws(() => getS2CellTokens(Number.NaN, 0), /Invalid coordinates/)
})
