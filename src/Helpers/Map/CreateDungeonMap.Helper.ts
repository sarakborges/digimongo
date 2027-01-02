import { createMapPointCollectionState } from './CreateMapPointCollectionState.Helper'
import { loadMapPointCollection } from './LoadMapPointCollection.Helper'
import type { MapPointCollection } from './MapPointCollection.Type'
import { shouldUpdateMapPointCollection } from './ShouldUpdateMapPointCollection.Helper'
import { updateMapPointCollection } from './UpdateMapPointCollection.Helper'
import type { Map as MapLibreMap } from 'maplibre-gl'

import type { Coordinates } from '@/Types/Index'

import { ACCESS_POINT_VISIBILITY_REFRESH_METERS } from '@/Constants/AccessPoints.Constants'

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
