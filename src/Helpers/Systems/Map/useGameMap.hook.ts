import { useEffect, useRef, useState } from 'react'

import { Map as MapLibreMap, setWorkerUrl } from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'

import type { WorldSnapshot } from '../../../Types/WorldSnapshot.type'
import type { UseGameMapProps } from './UseGameMapProps.type'
import type {
  GameMapSessionState,
  WorldSnapshotHandler
} from './GameMapSessionState.type'
import { applyWorldSnapshotToMap } from './applyWorldSnapshotToMap.helper'
import { resolveMapColorToken } from './resolveMapColorToken.helper'
import { startGameMapRangeAnimation } from './startGameMapRangeAnimation.helper'

import {
  GAME_ZOOM,
  MAP_MAX_PITCH,
  MAP_MAX_ZOOM,
  MAP_MIN_ZOOM,
  MAP_PITCH,
  MAP_STYLE_URL
} from '../../../Constants/Game.constants'
import {
  addDungeonLayers,
  addGameMapSources,
  addPlayerPositionGlowLayer,
  addPlayerProfileMarker,
  addPlayerRangeLayer,
  addPointOfInterestLayers,
  addSpawnTokenLayers,
  applyMapPalette,
  attachMapBearingRotation,
  createDungeonMap,
  createPointOfInterestMap,
  loadDigimonTokenImages,
  registerMapDungeonClick,
  registerMapHoverInteractions,
  registerMapPointOfInterestClick
} from '../../Map'

setWorkerUrl(workerUrl)

export function useGameMap({
  initialPosition: playerPosition,
  positionRef,
  tokensRef,
  canInteractWithWorld,
  onEncounterSelect,
  onPointOfInterestSelect,
  onDungeonSelect
}: UseGameMapProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<MapLibreMap | null>(null)
  const worldSnapshotHandlerRef = useRef<WorldSnapshotHandler | null>(null)
  const pendingWorldSnapshotRef = useRef<WorldSnapshot | null>(null)
  const onEncounterSelectRef = useRef(onEncounterSelect)
  const onPointOfInterestSelectRef = useRef(onPointOfInterestSelect)
  const onDungeonSelectRef = useRef(onDungeonSelect)
  const [mapReady, setMapReady] = useState(false)
  const [pointsOfInterestReady, setPointsOfInterestReady] = useState(false)
  const hasInitialPosition = playerPosition !== null

  useEffect(() => {
    onEncounterSelectRef.current = onEncounterSelect
  }, [onEncounterSelect])

  useEffect(() => {
    onPointOfInterestSelectRef.current = onPointOfInterestSelect
  }, [onPointOfInterestSelect])

  useEffect(() => {
    onDungeonSelectRef.current = onDungeonSelect
  }, [onDungeonSelect])

  useEffect(() => {
    const mapContainer = mapContainerRef.current

    if (!hasInitialPosition || !playerPosition || !mapContainer) {
      return
    }

    setPointsOfInterestReady(false)

    const initialPosition = playerPosition
    const coordinates: [number, number] = [
      initialPosition.longitude,
      initialPosition.latitude
    ]

    const map = new MapLibreMap({
      container: mapContainer,
      style: MAP_STYLE_URL,
      center: coordinates,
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

    const mapBearingRotation = attachMapBearingRotation(map)
    const sessionState: GameMapSessionState = {
      isDisposed: false,
      dungeonMapReady: false,
      rangeAnimationStarted: false,
      stopPlayerRangeAnimation: null
    }
    const resizeObserver =
      typeof ResizeObserver === 'undefined'
        ? null
        : new ResizeObserver(() => {
            map.resize()
          })

    resizeObserver?.observe(mapContainer)

    const poiMap = createPointOfInterestMap(map, initialPosition, positionRef)
    const dungeonMap = createDungeonMap(map, initialPosition, positionRef)

    map.once('load', () => {
      for (const layer of map.getStyle().layers ?? []) {
        if (layer.type === 'symbol') {
          map.setLayoutProperty(layer.id, 'visibility', 'none')
        }
      }

      applyMapPalette(map, resolveMapColorToken)
      addPlayerRangeLayer(map, initialPosition, resolveMapColorToken)
      addGameMapSources(map, initialPosition)

      worldSnapshotHandlerRef.current = async (snapshot) => {
        await Promise.all([
          poiMap.load(snapshot.accessPoints),
          dungeonMap.load(snapshot.dungeons)
        ])

        if (sessionState.isDisposed) return

        sessionState.dungeonMapReady = true
        startGameMapRangeAnimation({
          state: sessionState,
          map,
          initialPosition,
          positionRef,
          canInteractWithWorld,
          poiMap,
          dungeonMap
        })
        setPointsOfInterestReady(true)
      }

      const pendingSnapshot = pendingWorldSnapshotRef.current

      if (pendingSnapshot) {
        pendingWorldSnapshotRef.current = null
        void worldSnapshotHandlerRef.current(pendingSnapshot)
      }

      addPlayerPositionGlowLayer(map, resolveMapColorToken)
      addPlayerProfileMarker(map, resolveMapColorToken)
      addSpawnTokenLayers(map, resolveMapColorToken)
      addPointOfInterestLayers(map, resolveMapColorToken)
      addDungeonLayers(map, resolveMapColorToken)
      for (const layerId of [
        'dungeon-glow',
        'dungeon-shadow',
        'dungeon-marker'
      ]) {
        map.setLayoutProperty(layerId, 'visibility', 'none')
      }

      registerMapHoverInteractions({
        map,
        positionRef,
        tokensRef,
        canInteract: canInteractWithWorld
      })

      registerMapPointOfInterestClick({
        map,
        positionRef,
        isClickSuppressed: mapBearingRotation.isClickSuppressed,
        canInteract: canInteractWithWorld,
        onSelect: (point) => onPointOfInterestSelectRef.current(point)
      })

      registerMapDungeonClick({
        map,
        poiMap,
        isClickSuppressed: mapBearingRotation.isClickSuppressed,
        isDisposed: () => sessionState.isDisposed,
        positionRef,
        canInteract: canInteractWithWorld,
        onSelect: (dungeon) => onDungeonSelectRef.current(dungeon)
      })

      void loadDigimonTokenImages({
        map,
        positionRef,
        tokensRef,
        isDisposed: () => sessionState.isDisposed,
        isClickSuppressed: mapBearingRotation.isClickSuppressed,
        canInteract: canInteractWithWorld,
        onEncounterSelect: (encounter) =>
          onEncounterSelectRef.current(encounter)
      })
        .then(() => {
          if (!sessionState.isDisposed) setMapReady(true)
        })
        .catch((imageError: unknown) => {
          if (sessionState.isDisposed) return

          console.error('Could not load Digimon art.', imageError)
          setMapReady(true)
        })
    })

    return () => {
      sessionState.isDisposed = true
      worldSnapshotHandlerRef.current = null
      pendingWorldSnapshotRef.current = null
      poiMap.dispose()
      dungeonMap.dispose()
      sessionState.stopPlayerRangeAnimation?.()
      mapBearingRotation.cleanup()
      resizeObserver?.disconnect()
      map.remove()
      mapRef.current = null
      setMapReady(false)
      setPointsOfInterestReady(false)
    }
  }, [hasInitialPosition, canInteractWithWorld])

  return {
    mapContainerRef,
    mapRef,
    mapReady,
    pointsOfInterestReady,
    applyWorldSnapshot: (snapshot: WorldSnapshot) =>
      applyWorldSnapshotToMap(
        snapshot,
        worldSnapshotHandlerRef.current,
        pendingWorldSnapshotRef
      )
  }
}
