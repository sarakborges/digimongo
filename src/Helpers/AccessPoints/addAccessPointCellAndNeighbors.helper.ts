import { S2CellId } from 'nodes2ts'

import { ACCESS_POINT_S2_LEVEL } from '../../Constants/AccessPoints.constants'

export function addAccessPointCellAndNeighbors(
  nearbyCells: Map<string, S2CellId>,
  cell: S2CellId
) {
  nearbyCells.set(cell.toToken(), cell)

  cell.getAllNeighbors(ACCESS_POINT_S2_LEVEL).forEach((neighbor) => {
    nearbyCells.set(neighbor.toToken(), neighbor)
  })
}
