import { accessPointRepositoryState } from './AccessPointRepository.state'
import { initializeAccessPointCache } from './initializeAccessPointCache.helper'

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
