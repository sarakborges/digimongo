import {
  ACCESS_POINT_VISIBILITY_REFRESH_METERS
} from '../../Constants/AccessPoints.constants'
import { getDistanceInMeters } from '../Geo'
import { getAccessPointCellIds } from '../AccessPoints'
import type { Coordinates } from '../../Types'
import type { RemotePointOfInterestMapState } from './RemotePointOfInterestMap.type'

export function shouldUpdateRemotePointOfInterestMap(
  state: RemotePointOfInterestMapState,
  position: Coordinates
) {
  const canFetch = state.canFetchMissingCells()
  const resumedAfterFastMovement =
    canFetch && !state.lastCanFetchMissingCells
  state.lastCanFetchMissingCells = canFetch

  if (!canFetch) return false

  const cellSignature = getAccessPointCellIds(position).join('|')
  const distanceFromLastUpdate = state.lastPosition
    ? getDistanceInMeters(state.lastPosition, position)
    : Number.POSITIVE_INFINITY

  return (
    resumedAfterFastMovement ||
    state.lastPosition === null ||
    distanceFromLastUpdate >= ACCESS_POINT_VISIBILITY_REFRESH_METERS ||
    cellSignature !== state.lastCellSignature ||
    (state.lastFailedAt > 0 && Date.now() - state.lastFailedAt >= 10000)
  )
}
