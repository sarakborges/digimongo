import type { Coordinates } from '../../Types'
import { createMapPointCollectionState } from './createMapPointCollectionState.helper'
import { loadMapPointCollection } from './loadMapPointCollection.helper'
import { shouldUpdateMapPointCollection } from './shouldUpdateMapPointCollection.helper'
import { updateMapPointCollection } from './updateMapPointCollection.helper'
import type { MapPointCollection } from './MapPointCollection.type'
import type { Map as MapLibreMap } from 'maplibre-gl'

import { ACCESS_POINT_VISIBILITY_REFRESH_METERS } from '../../Constants/AccessPoints.constants'

export function createDungeonMap(
  map: MapLibreMap,
  initialPosition: Coordinates,
  positionRef: { current: Coordinates | null }
) {
  const state = createMapPointCollectionState({
    map,
    sourceId: 'dungeons',
    sourceUnavailableMessage: 'The dungeon map source is unavailable.',
    featureIdProperty: 'dungeonId',
    initialPosition,
    positionRef,
    minimumUpdateDistanceMeters: 0,
    shouldUpdateDistanceMeters: ACCESS_POINT_VISIBILITY_REFRESH_METERS,
    useLatitudeIndex: false,
    normalizeTags: false
  })

  return {
    load: (collection?: MapPointCollection) =>
      loadMapPointCollection(state, collection),
    updateVisibleDungeons: (center: Coordinates) =>
      updateMapPointCollection(state, center),
    shouldUpdate: (position: Coordinates) =>
      shouldUpdateMapPointCollection(state, position),
    dispose: (): void => undefined
  }
}
