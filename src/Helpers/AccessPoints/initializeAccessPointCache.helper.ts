import { accessPointRepositoryState } from './accessPointRepository.state'
import { fetchAccessPointDatabaseVersion } from './fetchAccessPointDatabaseVersion.helper'
import { openAccessPointDatabase } from './openAccessPointDatabase.helper'
import { synchronizeAccessPointCacheVersion } from './synchronizeAccessPointCacheVersion.helper'

export async function initializeAccessPointCache(apiBaseUrl: string) {
  const version = await fetchAccessPointDatabaseVersion(apiBaseUrl)

  try {
    accessPointRepositoryState.database = await openAccessPointDatabase()
    await synchronizeAccessPointCacheVersion(
      accessPointRepositoryState.database,
      version
    )
  } catch (error) {
    accessPointRepositoryState.database?.close()
    accessPointRepositoryState.database = null
    console.warn('Access Point cache is using memory only.', error)
  }
}
