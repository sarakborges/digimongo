import type { AccessPointFeature } from '../../Types/AccessPointFeature.type'

import { ACCESS_POINT_CACHE_CELLS_STORE } from '../../Constants/AccessPoints.constants'

type CachedAccessPointCell = {
  cellId: string
  features: AccessPointFeature[]
}

export async function getCachedAccessPointCells(
  database: IDBDatabase,
  cellIds: string[]
): Promise<Map<string, AccessPointFeature[]>> {
  const transaction = database.transaction(
    ACCESS_POINT_CACHE_CELLS_STORE,
    'readonly'
  )
  const store = transaction.objectStore(ACCESS_POINT_CACHE_CELLS_STORE)
  const requests = cellIds.map(
    (cellId) =>
      new Promise<CachedAccessPointCell | null>((resolve, reject) => {
        const request = store.get(cellId)
        request.onsuccess = () => resolve(request.result ?? null)
        request.onerror = () =>
          reject(
            request.error ?? new Error('Could not read Access Point cache.')
          )
      })
  )
  const entries = await Promise.all(requests)

  return new Map(
    entries.flatMap((entry) =>
      entry ? [[entry.cellId, entry.features] as const] : []
    )
  )
}
