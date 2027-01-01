import type { MapPointCollectionState } from './MapPointCollection.Type'

import type { Coordinates } from '@/Types/Index'

import { getDistanceInMeters } from '@/Helpers/Geo/Index'

export function shouldUpdateMapPointCollection(
  state: MapPointCollectionState,
  position: Coordinates
) {
  return (
    state.collection !== null &&
    (!state.lastPosition ||
      getDistanceInMeters(state.lastPosition, position) >=
        state.shouldUpdateDistanceMeters)
  )
}
