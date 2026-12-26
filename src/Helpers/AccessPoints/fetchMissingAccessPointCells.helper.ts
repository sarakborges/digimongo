import { fetchAccessPointCells } from './fetchAccessPointCells.helper'
import { groupAccessPointFeaturesByCell } from './groupAccessPointFeaturesByCell.helper'
import { saveAccessPointCells } from './saveAccessPointCells.helper'
import { accessPointRepositoryState } from './AccessPointRepository.state'

export function fetchMissingAccessPointCells(
  apiBaseUrl: string,
  cellIds: string[]
) {
  if (cellIds.length === 0) return Promise.resolve()

  const request = fetchAccessPointCells(apiBaseUrl, cellIds)
    .then(async (collection) => {
      const cells = groupAccessPointFeaturesByCell(
        collection.features,
        cellIds
      )

      cells.forEach(({ cellId, features }) =>
        accessPointRepositoryState.memoryCache.set(cellId, features)
      )

      const database = accessPointRepositoryState.database

      if (database) {
        try {
          await saveAccessPointCells(database, cells)
        } catch (error) {
          console.warn('Could not persist the Access Point cache.', error)
        }
      }
    })
    .finally(() => {
      cellIds.forEach((cellId) =>
        accessPointRepositoryState.inFlightCells.delete(cellId)
      )
    })

  cellIds.forEach((cellId) =>
    accessPointRepositoryState.inFlightCells.set(cellId, request)
  )

  return request
}
