import type { Coordinates } from '../../Types'
import type { Map as MapLibreMap } from 'maplibre-gl'

import { disposeRemotePointOfInterestMap } from './disposeRemotePointOfInterestMap.helper'
import { getRemotePointOfInterestCollection } from './getRemotePointOfInterestCollection.helper'
import { loadRemotePointOfInterestMap } from './loadRemotePointOfInterestMap.helper'
import type { RemotePointOfInterestMapState } from './RemotePointOfInterestMap.type'
import { shouldUpdateRemotePointOfInterestMap } from './shouldUpdateRemotePointOfInterestMap.helper'
import { updateRemotePointOfInterestMap } from './updateRemotePointOfInterestMap.helper'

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
