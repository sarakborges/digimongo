import type { AccessPointFeature } from '../../Types/AccessPointFeature.type'
import { fetchAccessPointCells } from './fetchAccessPointCells.helper'
import { fetchAccessPointDatabaseVersion } from './fetchAccessPointDatabaseVersion.helper'
import { getCachedAccessPointCells } from './getCachedAccessPointCells.helper'
import { groupAccessPointFeaturesByCell } from './groupAccessPointFeaturesByCell.helper'
import { openAccessPointDatabase } from './openAccessPointDatabase.helper'
import { saveAccessPointCells } from './saveAccessPointCells.helper'
import { synchronizeAccessPointCacheVersion } from './synchronizeAccessPointCacheVersion.helper'

export function createAccessPointRepository(apiBaseUrl: string) {
  const memoryCache = new Map<string, AccessPointFeature[]>()
  let database: IDBDatabase | null = null
  let initialization: Promise<void> | null = null

  const initialize = () => {
    if (!initialization) {
      initialization = initializeCache()
    }

    return initialization
  }

  const initializeCache = async () => {
    const version = await fetchAccessPointDatabaseVersion(apiBaseUrl)

    try {
      database = await openAccessPointDatabase()
      await synchronizeAccessPointCacheVersion(database, version)
    } catch (error) {
      database?.close()
      database = null
      console.warn('Access Point cache is using memory only.', error)
    }
  }

  const loadCells = async (
    cellIds: string[],
    canFetchMissing: boolean
  ): Promise<AccessPointFeature[]> => {
    await initialize()

    const uncachedIds = cellIds.filter((cellId) => !memoryCache.has(cellId))

    if (database && uncachedIds.length > 0) {
      try {
        const cachedCells = await getCachedAccessPointCells(
          database,
          uncachedIds
        )
        cachedCells.forEach((features, cellId) =>
          memoryCache.set(cellId, features)
        )
      } catch (error) {
        console.warn('Could not read the Access Point cache.', error)
        database.close()
        database = null
      }
    }

    const missingIds = cellIds.filter((cellId) => !memoryCache.has(cellId))

    if (canFetchMissing && missingIds.length > 0) {
      const collection = await fetchAccessPointCells(apiBaseUrl, missingIds)
      const cells = groupAccessPointFeaturesByCell(
        collection.features,
        missingIds
      )

      cells.forEach(({ cellId, features }) =>
        memoryCache.set(cellId, features)
      )

      if (database) {
        try {
          await saveAccessPointCells(database, cells)
        } catch (error) {
          console.warn('Could not persist the Access Point cache.', error)
        }
      }
    }

    return cellIds.flatMap((cellId) => memoryCache.get(cellId) ?? [])
  }

  return { initialize, loadCells }
}
