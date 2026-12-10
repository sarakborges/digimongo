import { S2CellId, S2LatLng } from 'nodes2ts'

import type { Coordinates } from '../../Types'
import { ACCESS_POINT_S2_LEVEL } from '../../Constants/AccessPoints.constants'

export function getAccessPointCellIds(position: Coordinates): string[] {
  const centerCell = S2CellId.fromPoint(
    S2LatLng.fromDegrees(position.latitude, position.longitude).toPoint()
  ).parentL(ACCESS_POINT_S2_LEVEL)

  return [
    ...new Set(
      [centerCell, ...centerCell.getAllNeighbors(ACCESS_POINT_S2_LEVEL)].map(
        (cell) => cell.toToken()
      )
    )
  ]
}
