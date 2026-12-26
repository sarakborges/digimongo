import { getCachedAccessPointCells } from './getCachedAccessPointCells.helper'
import { accessPointRepositoryState } from './AccessPointRepository.state'

export async function readCachedAccessPointCellsIntoMemory(
  cellIds: string[]
) {
  const { database, memoryCache } = accessPointRepositoryState

  if (!database || cellIds.length === 0) return

  try {
    const cachedCells = await getCachedAccessPointCells(database, cellIds)
    cachedCells.forEach((features, cellId) => memoryCache.set(cellId, features))
  } catch (error) {
    console.warn('Could not read the Access Point cache.', error)
    database.close()
    accessPointRepositoryState.database = null
  }
}
