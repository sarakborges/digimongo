import type { Coordinates } from '../../Types'
import { S2CellId, S2LatLng } from 'nodes2ts'

import { addAccessPointCellAndNeighbors } from './addAccessPointCellAndNeighbors.helper'

import { ACCESS_POINT_S2_LEVEL } from '../../Constants/AccessPoints.constants'

export function getAccessPointCellIds(position: Coordinates): string[] {
  const centerCell = S2CellId.fromPoint(
    S2LatLng.fromDegrees(position.latitude, position.longitude).toPoint()
  ).parentL(ACCESS_POINT_S2_LEVEL)
  const nearbyCells = new Map<string, S2CellId>()

  addAccessPointCellAndNeighbors(nearbyCells, centerCell)
  centerCell
    .getAllNeighbors(ACCESS_POINT_S2_LEVEL)
    .forEach((neighbor) =>
      addAccessPointCellAndNeighbors(nearbyCells, neighbor)
    )

  return [...nearbyCells.keys()]
}
