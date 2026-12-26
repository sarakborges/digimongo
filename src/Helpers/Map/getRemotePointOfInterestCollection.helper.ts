import type {
  RemotePointCollection,
  RemotePointOfInterestMapState
} from './RemotePointOfInterestMap.type'

export function getRemotePointOfInterestCollection(
  state: RemotePointOfInterestMapState
): RemotePointCollection {
  return state.collection
}
