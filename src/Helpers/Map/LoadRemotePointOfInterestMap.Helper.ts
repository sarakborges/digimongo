import type { RemotePointOfInterestMapState } from './RemotePointOfInterestMap.Type'
import { updateRemotePointOfInterestMap } from './UpdateRemotePointOfInterestMap.Helper'

import { ACCESS_POINTS_API_BASE_URL } from '@/Constants/AccessPoints.Constants'

import { initializeAccessPointRepository } from '@/Helpers/AccessPoints/Index'

export async function loadRemotePointOfInterestMap(
  state: RemotePointOfInterestMapState
) {
  await initializeAccessPointRepository(ACCESS_POINTS_API_BASE_URL)
  await updateRemotePointOfInterestMap(
    state,
    state.positionRef.current ?? state.initialPosition
  )
  return true
}
