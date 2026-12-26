import type { RemotePointOfInterestMapState } from './RemotePointOfInterestMap.type'

export function disposeRemotePointOfInterestMap(
  state: RemotePointOfInterestMapState
) {
  state.isDisposed = true
  state.requestRevision += 1
}
