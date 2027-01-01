import { accessPointRepositoryState } from './AccessPointRepository.State'
import { initializeAccessPointCache } from './InitializeAccessPointCache.Helper'

export function initializeAccessPointRepository(apiBaseUrl: string) {
  if (!accessPointRepositoryState.initialization) {
    accessPointRepositoryState.initialization = initializeAccessPointCache(
      apiBaseUrl
    ).catch((error: unknown) => {
      accessPointRepositoryState.initialization = null
      throw error
    })
  }

  return accessPointRepositoryState.initialization
}
