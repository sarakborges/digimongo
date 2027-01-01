import type { RemotePointOfInterestMapState } from './RemotePointOfInterestMap.Type'

export function disposeRemotePointOfInterestMap(
  state: RemotePointOfInterestMapState
) {
  state.isDisposed = true
  state.requestRevision += 1
}
