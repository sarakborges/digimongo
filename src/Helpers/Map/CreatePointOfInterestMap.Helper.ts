import { createMapPointCollectionState } from './CreateMapPointCollectionState.Helper'
import { getMapPointCollection } from './GetMapPointCollection.Helper'
import { loadMapPointCollection } from './LoadMapPointCollection.Helper'
import type { MapPointCollection } from './MapPointCollection.Type'
import { shouldUpdateMapPointCollection } from './ShouldUpdateMapPointCollection.Helper'
import { updateMapPointCollection } from './UpdateMapPointCollection.Helper'
import type { Map as MapLibreMap } from 'maplibre-gl'

import type { Coordinates } from '@/Types/Index'

export function createPointOfInterestMap(
  map: MapLibreMap,
  initialPosition: Coordinates,
  positionRef: { current: Coordinates | null }
) {
  const state = createMapPointCollectionState({
    map,
    sourceId: 'pois',
    sourceUnavailableMessage: 'The POI map source is unavailable.',
    featureIdProperty: 'id',
    initialPosition,
    positionRef,
    minimumUpdateDistanceMeters: 0.25,
    shouldUpdateDistanceMeters: 0.25,
    useLatitudeIndex: true,
    normalizeTags: true
  })

  return {
    load: (collection?: MapPointCollection) =>
      loadMapPointCollection(state, collection),
    updateVisiblePointOfInterests: (center: Coordinates) =>
      updateMapPointCollection(state, center),
    getCollection: () => getMapPointCollection(state),
    shouldUpdate: (position: Coordinates) =>
      shouldUpdateMapPointCollection(state, position),
    dispose: (): void => undefined
  }
}
