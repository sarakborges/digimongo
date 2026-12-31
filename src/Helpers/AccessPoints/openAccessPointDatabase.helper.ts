import { accessPointDatabaseState } from './accessPointDatabase.state'

import {
  ACCESS_POINT_CACHE_CELLS_STORE,
  ACCESS_POINT_CACHE_DATABASE_NAME,
  ACCESS_POINT_CACHE_DATABASE_VERSION,
  ACCESS_POINT_CACHE_METADATA_STORE
} from '../../Constants/AccessPoints.constants'

export function openAccessPointDatabase(): Promise<IDBDatabase> {
  if (typeof indexedDB === 'undefined') {
    return Promise.reject(new Error('IndexedDB is not available.'))
  }

  if (!accessPointDatabaseState.promise) {
    accessPointDatabaseState.promise = new Promise((resolve, reject) => {
      const request = indexedDB.open(
        ACCESS_POINT_CACHE_DATABASE_NAME,
        ACCESS_POINT_CACHE_DATABASE_VERSION
      )

      request.onupgradeneeded = () => {
        const database = request.result

        if (
          !database.objectStoreNames.contains(ACCESS_POINT_CACHE_CELLS_STORE)
        ) {
          database.createObjectStore(ACCESS_POINT_CACHE_CELLS_STORE, {
            keyPath: 'cellId'
          })
        }

        if (
          !database.objectStoreNames.contains(ACCESS_POINT_CACHE_METADATA_STORE)
        ) {
          database.createObjectStore(ACCESS_POINT_CACHE_METADATA_STORE, {
            keyPath: 'key'
          })
        }
      }

      request.onsuccess = () => resolve(request.result)
      request.onerror = () => {
        accessPointDatabaseState.promise = null
        reject(request.error ?? new Error('Could not open Access Point cache.'))
      }
      request.onblocked = () => {
        accessPointDatabaseState.promise = null
        reject(new Error('Access Point cache upgrade was blocked.'))
      }
    })
  }

  return accessPointDatabaseState.promise
}
