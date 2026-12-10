import type { AccessPointFeature } from '../../Types/AccessPointFeature.type'

import { ACCESS_POINT_CACHE_CELLS_STORE } from '../../Constants/AccessPoints.constants'

type AccessPointCellEntry = {
  cellId: string
  features: AccessPointFeature[]
}

export function saveAccessPointCells(
  database: IDBDatabase,
  cells: AccessPointCellEntry[]
): Promise<void> {
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(
      ACCESS_POINT_CACHE_CELLS_STORE,
      'readwrite'
    )
    const store = transaction.objectStore(ACCESS_POINT_CACHE_CELLS_STORE)

    cells.forEach((cell) => store.put(cell))
    transaction.oncomplete = () => resolve()
    transaction.onerror = () =>
      reject(
        transaction.error ?? new Error('Could not save Access Point cache.')
      )
    transaction.onabort = () =>
      reject(
        transaction.error ?? new Error('Access Point cache write aborted.')
      )
  })
}
