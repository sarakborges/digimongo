import type { Coordinates } from '../../Types'
import { getDistanceInMeters } from '../Geo'
import type { MapPointCollectionState } from './MapPointCollection.type'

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
