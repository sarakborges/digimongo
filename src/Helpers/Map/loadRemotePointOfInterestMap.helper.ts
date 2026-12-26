import { initializeAccessPointRepository } from '../AccessPoints'
import type { RemotePointOfInterestMapState } from './RemotePointOfInterestMap.type'
import { updateRemotePointOfInterestMap } from './updateRemotePointOfInterestMap.helper'

import { ACCESS_POINTS_API_BASE_URL } from '../../Constants/AccessPoints.constants'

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
