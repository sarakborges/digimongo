import { accessPointRepositoryState } from './AccessPointRepository.state'
import { fetchMissingAccessPointCells } from './fetchMissingAccessPointCells.helper'
import { initializeAccessPointRepository } from './initializeAccessPointRepository.helper'
import { readCachedAccessPointCellsIntoMemory } from './readCachedAccessPointCellsIntoMemory.helper'

import type { AccessPointFeature } from '../../Types/AccessPointFeature.type'

export async function loadAccessPointCells(
  apiBaseUrl: string,
  cellIds: string[],
  canFetchMissing: boolean
): Promise<AccessPointFeature[]> {
  await initializeAccessPointRepository(apiBaseUrl)

  const { memoryCache, inFlightCells } = accessPointRepositoryState
  const uncachedIds = cellIds.filter((cellId) => !memoryCache.has(cellId))

  await readCachedAccessPointCellsIntoMemory(uncachedIds)

  const missingIds = cellIds.filter((cellId) => !memoryCache.has(cellId))

  if (canFetchMissing && missingIds.length > 0) {
    const pendingIds = missingIds.filter((cellId) => !inFlightCells.has(cellId))

    if (pendingIds.length > 0) {
      void fetchMissingAccessPointCells(apiBaseUrl, pendingIds).catch(
        () => undefined
      )
    }

    await Promise.all(
      missingIds.flatMap((cellId) => {
        const request = inFlightCells.get(cellId)
        return request ? [request] : []
      })
    )
  }

  return cellIds.flatMap((cellId) => memoryCache.get(cellId) ?? [])
}
