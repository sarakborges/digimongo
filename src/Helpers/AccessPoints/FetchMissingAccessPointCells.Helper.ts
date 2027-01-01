import { accessPointRepositoryState } from './AccessPointRepository.State'
import { fetchAccessPointCells } from './FetchAccessPointCells.Helper'
import { groupAccessPointFeaturesByCell } from './GroupAccessPointFeaturesByCell.Helper'
import { saveAccessPointCells } from './SaveAccessPointCells.Helper'

export function fetchMissingAccessPointCells(
  apiBaseUrl: string,
  cellIds: string[]
) {
  if (cellIds.length === 0) return Promise.resolve()

  const request = fetchAccessPointCells(apiBaseUrl, cellIds)
    .then(async (collection) => {
      const cells = groupAccessPointFeaturesByCell(collection.features, cellIds)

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
