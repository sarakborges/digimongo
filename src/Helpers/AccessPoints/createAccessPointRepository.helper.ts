import { fetchAccessPointCells } from './fetchAccessPointCells.helper'
import { fetchAccessPointDatabaseVersion } from './fetchAccessPointDatabaseVersion.helper'
import { getCachedAccessPointCells } from './getCachedAccessPointCells.helper'
import { groupAccessPointFeaturesByCell } from './groupAccessPointFeaturesByCell.helper'
import { openAccessPointDatabase } from './openAccessPointDatabase.helper'
import { saveAccessPointCells } from './saveAccessPointCells.helper'
import { synchronizeAccessPointCacheVersion } from './synchronizeAccessPointCacheVersion.helper'

import type { AccessPointFeature } from '../../Types/AccessPointFeature.type'

export function createAccessPointRepository(apiBaseUrl: string) {
  const memoryCache = new Map<string, AccessPointFeature[]>()
  const inFlightCells = new Map<string, Promise<void>>()
  let database: IDBDatabase | null = null
  let initialization: Promise<void> | null = null

  const initialize = () => {
    if (!initialization) {
      initialization = initializeCache().catch((error: unknown) => {
        initialization = null
        throw error
      })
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

  const readCachedCells = async (cellIds: string[]) => {
    if (!database || cellIds.length === 0) {
      return
    }

    try {
      const cachedCells = await getCachedAccessPointCells(database, cellIds)
      cachedCells.forEach((features, cellId) =>
        memoryCache.set(cellId, features)
      )
    } catch (error) {
      console.warn('Could not read the Access Point cache.', error)
      database.close()
      database = null
    }
  }

  const fetchCells = (cellIds: string[]) => {
    if (cellIds.length === 0) {
      return Promise.resolve()
    }

    const request = fetchAccessPointCells(apiBaseUrl, cellIds)
      .then(async (collection) => {
        const cells = groupAccessPointFeaturesByCell(
          collection.features,
          cellIds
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
      })
      .finally(() => {
        cellIds.forEach((cellId) => inFlightCells.delete(cellId))
      })

    cellIds.forEach((cellId) => inFlightCells.set(cellId, request))
    return request
  }

  const loadCells = async (
    cellIds: string[],
    canFetchMissing: boolean
  ): Promise<AccessPointFeature[]> => {
    await initialize()

    const uncachedIds = cellIds.filter((cellId) => !memoryCache.has(cellId))
    await readCachedCells(uncachedIds)

    const missingIds = cellIds.filter((cellId) => !memoryCache.has(cellId))

    if (canFetchMissing && missingIds.length > 0) {
      const pendingIds = missingIds.filter(
        (cellId) => !inFlightCells.has(cellId)
      )

      if (pendingIds.length > 0) {
        void fetchCells(pendingIds).catch(() => undefined)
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

  return { initialize, loadCells }
}
