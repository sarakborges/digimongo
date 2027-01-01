import { disposeRemotePointOfInterestMap } from './DisposeRemotePointOfInterestMap.Helper'
import { getRemotePointOfInterestCollection } from './GetRemotePointOfInterestCollection.Helper'
import { loadRemotePointOfInterestMap } from './LoadRemotePointOfInterestMap.Helper'
import type { RemotePointOfInterestMapState } from './RemotePointOfInterestMap.Type'
import { shouldUpdateRemotePointOfInterestMap } from './ShouldUpdateRemotePointOfInterestMap.Helper'
import { updateRemotePointOfInterestMap } from './UpdateRemotePointOfInterestMap.Helper'
import type { Map as MapLibreMap } from 'maplibre-gl'

import type { Coordinates } from '@/Types/Index'

export function createRemotePointOfInterestMap(
  map: MapLibreMap,
  initialPosition: Coordinates,
  positionRef: { current: Coordinates | null },
  canFetchMissingCells: () => boolean
) {
  const state: RemotePointOfInterestMapState = {
    map,
    initialPosition,
    positionRef,
    canFetchMissingCells,
    collection: {
      type: 'FeatureCollection',
      features: []
    },
    indexedPoints: [],
    lastPosition: null,
    lastCellSignature: '',
    lastCanFetchMissingCells: canFetchMissingCells(),
    lastFailedAt: 0,
    requestRevision: 0,
    isDisposed: false
  }

  return {
    load: () => loadRemotePointOfInterestMap(state),
    updateVisiblePointOfInterests: (center: Coordinates) =>
      updateRemotePointOfInterestMap(state, center),
    getCollection: () => getRemotePointOfInterestCollection(state),
    shouldUpdate: (position: Coordinates) =>
      shouldUpdateRemotePointOfInterestMap(state, position),
    dispose: () => disposeRemotePointOfInterestMap(state)
  }
}
