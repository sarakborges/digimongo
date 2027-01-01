import type {
  CreateMapPointCollectionStateProps,
  MapPointCollectionState
} from './MapPointCollection.Type'

export function createMapPointCollectionState(
  props: CreateMapPointCollectionStateProps
): MapPointCollectionState {
  return {
    ...props,
    collection: null,
    indexedPoints: [],
    lastPosition: null,
    lastVisibleIds: null
  }
}
