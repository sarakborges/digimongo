import type { Coordinates } from '../../Types'
import { createMapPointCollectionState } from './createMapPointCollectionState.helper'
import { getMapPointCollection } from './getMapPointCollection.helper'
import { loadMapPointCollection } from './loadMapPointCollection.helper'
import { shouldUpdateMapPointCollection } from './shouldUpdateMapPointCollection.helper'
import { updateMapPointCollection } from './updateMapPointCollection.helper'
import type { MapPointCollection } from './MapPointCollection.type'
import type { Map as MapLibreMap } from 'maplibre-gl'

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
