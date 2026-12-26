import type {
  CreateMapPointCollectionStateProps,
  MapPointCollectionState
} from './MapPointCollection.type'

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
