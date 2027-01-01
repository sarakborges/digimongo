import type {
  RemotePointCollection,
  RemotePointOfInterestMapState
} from './RemotePointOfInterestMap.Type'

export function getRemotePointOfInterestCollection(
  state: RemotePointOfInterestMapState
): RemotePointCollection {
  return state.collection
}
