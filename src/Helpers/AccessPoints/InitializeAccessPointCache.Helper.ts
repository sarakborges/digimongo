import { accessPointRepositoryState } from './AccessPointRepository.State'
import { fetchAccessPointDatabaseVersion } from './FetchAccessPointDatabaseVersion.Helper'
import { openAccessPointDatabase } from './OpenAccessPointDatabase.Helper'
import { synchronizeAccessPointCacheVersion } from './SynchronizeAccessPointCacheVersion.Helper'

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
