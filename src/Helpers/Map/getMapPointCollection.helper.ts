import type {
  MapPointCollection,
  MapPointCollectionState
} from './MapPointCollection.type'

export function getMapPointCollection(
  state: MapPointCollectionState
): MapPointCollection | null {
  return state.collection
}
