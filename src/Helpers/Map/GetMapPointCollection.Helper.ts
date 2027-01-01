import type {
  MapPointCollection,
  MapPointCollectionState
} from './MapPointCollection.Type'

export function getMapPointCollection(
  state: MapPointCollectionState
): MapPointCollection | null {
  return state.collection
}
