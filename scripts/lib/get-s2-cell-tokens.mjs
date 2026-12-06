import { S2CellId, S2LatLng } from 'nodes2ts'

export const S2_LEVELS = {
  poi: 17,
  dungeon: 14
}

export function getS2CellTokens(latitude, longitude) {
  if (
    !Number.isFinite(latitude) ||
    !Number.isFinite(longitude) ||
    latitude < -90 ||
    latitude > 90 ||
    longitude < -180 ||
    longitude > 180
  ) {
    throw new Error('Invalid coordinates supplied to the S2 cell resolver.')
  }

  const leafCell = S2CellId.fromPoint(
    S2LatLng.fromDegrees(latitude, longitude).toPoint()
  )

  return {
    poiCellId: leafCell.parentL(S2_LEVELS.poi).toToken(),
    dungeonCellId: leafCell.parentL(S2_LEVELS.dungeon).toToken()
  }
}
