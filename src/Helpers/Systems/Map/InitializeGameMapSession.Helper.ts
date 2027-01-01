import { disposeGameMapSession } from './DisposeGameMapSession.Helper'
import type { GameMapSessionInitializationOptions } from './GameMapSessionInitializationOptions.Type'
import type { GameMapSessionResources } from './GameMapSessionResources.Type'
import { initializeLoadedGameMap } from './InitializeLoadedGameMap.Helper'
import { Map as MapLibreMap, setWorkerUrl } from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'

import {
  GAME_ZOOM,
  MAP_MAX_PITCH,
  MAP_MAX_ZOOM,
  MAP_MIN_ZOOM,
  MAP_PITCH,
  MAP_STYLE_URL
} from '@/Constants/Game.Constants'

import { attachMapBearingRotation } from '@/Helpers/Map/AttachMapBearingRotation.Helper'
import { createDungeonMap } from '@/Helpers/Map/CreateDungeonMap.Helper'
import { createPointOfInterestMap } from '@/Helpers/Map/CreatePointOfInterestMap.Helper'

setWorkerUrl(workerUrl)

export function initializeGameMapSession(
  options: GameMapSessionInitializationOptions
) {
  const { mapContainer, initialPosition, positionRef, mapRef } = options
  const map = new MapLibreMap({
    container: mapContainer,
    style: MAP_STYLE_URL,
    center: [initialPosition.longitude, initialPosition.latitude],
    zoom: GAME_ZOOM,
    minZoom: MAP_MIN_ZOOM,
    maxZoom: MAP_MAX_ZOOM,
    pitch: MAP_PITCH,
    maxPitch: MAP_MAX_PITCH,
    bearing: 0,
    interactive: true,
    dragPan: false,
    scrollZoom: { around: 'center' },
    boxZoom: false,
    dragRotate: false,
    keyboard: false,
    doubleClickZoom: false,
    touchZoomRotate: { around: 'center' },
    touchPitch: false,
    attributionControl: false
  })

  mapRef.current = map
  map.touchZoomRotate.disableRotation()

  const resources: GameMapSessionResources = {
    map,
    mapBearingRotation: attachMapBearingRotation(map),
    sessionState: {
      isDisposed: false,
      dungeonMapReady: false,
      rangeAnimationStarted: false,
      stopPlayerRangeAnimation: null
    },
    resizeObserver:
      typeof ResizeObserver === 'undefined'
        ? null
        : new ResizeObserver(() => map.resize()),
    poiMap: createPointOfInterestMap(map, initialPosition, positionRef),
    dungeonMap: createDungeonMap(map, initialPosition, positionRef)
  }

  resources.resizeObserver?.observe(mapContainer)
  map.once('load', () => initializeLoadedGameMap({ ...options, ...resources }))

  return () => disposeGameMapSession({ ...options, ...resources })
}
