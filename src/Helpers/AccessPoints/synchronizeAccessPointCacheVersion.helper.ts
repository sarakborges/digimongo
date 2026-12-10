import {
  ACCESS_POINT_CACHE_CELLS_STORE,
  ACCESS_POINT_CACHE_METADATA_STORE
} from '../../Constants/AccessPoints.constants'

export function synchronizeAccessPointCacheVersion(
  database: IDBDatabase,
  databaseVersion: string
): Promise<void> {
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(
      [ACCESS_POINT_CACHE_CELLS_STORE, ACCESS_POINT_CACHE_METADATA_STORE],
      'readwrite'
    )
    const metadataStore = transaction.objectStore(
      ACCESS_POINT_CACHE_METADATA_STORE
    )
    const request = metadataStore.get('databaseVersion')

    request.onsuccess = () => {
      if (request.result?.value === databaseVersion) {
        return
      }

      transaction.objectStore(ACCESS_POINT_CACHE_CELLS_STORE).clear()
      metadataStore.put({ key: 'databaseVersion', value: databaseVersion })
    }

    transaction.oncomplete = () => resolve()
    transaction.onerror = () =>
      reject(
        transaction.error ??
          new Error('Could not synchronize the Access Point cache version.')
      )
    transaction.onabort = () =>
      reject(
        transaction.error ??
          new Error('Access Point cache version update was aborted.')
      )
  })
}
