import { type MutableRefObject, useCallback, useEffect, useRef, useState } from 'react'

import {
  Map as MapLibreMap,
  setWorkerUrl,
  type GeoJSONSource
} from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'

import type {
  Coordinates,
  DigimonEncounter,
  PointOfInterest
} from '../../../Types'
import type { WorldSnapshot } from '../../../Types/WorldSnapshot.type'

import { ACCESS_POINTS_API_BASE_URL } from '../../../Constants/AccessPoints.constants'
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
  createPointOfInterestMap,
  createDungeonMap,
  loadDigimonTokenImages,
  registerMapDungeonClick,
  registerMapHoverInteractions,
  registerMapPointOfInterestClick,
  startPlayerRangeAnimation
} from '../../Map'

setWorkerUrl(workerUrl)

type UseGameMapProps = {
  initialPosition: Coordinates | null
  positionRef: MutableRefObject<Coordinates | null>
  tokensRef: MutableRefObject<DigimonEncounter[]>
  canInteractWithWorld: () => boolean
  onEncounterSelect: (encounter: DigimonEncounter) => void
  onPointOfInterestSelect: (point: PointOfInterest) => void
  onDungeonSelect: (dungeon: PointOfInterest) => void
}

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
  const worldSnapshotHandlerRef = useRef<
    ((snapshot: WorldSnapshot) => Promise<void>) | null
  >(null)
  const pendingWorldSnapshotRef = useRef<WorldSnapshot | null>(null)
  const onEncounterSelectRef = useRef(onEncounterSelect)
  const onPointOfInterestSelectRef = useRef(onPointOfInterestSelect)
  const onDungeonSelectRef = useRef(onDungeonSelect)
  const [mapReady, setMapReady] = useState(false)
  const [pointsOfInterestReady, setPointsOfInterestReady] = useState(false)
  const hasInitialPosition = playerPosition !== null

  const applyWorldSnapshot = useCallback((snapshot: WorldSnapshot) => {
    const handler = worldSnapshotHandlerRef.current

    if (handler) {
      void handler(snapshot).catch((error: unknown) => {
        console.error('Could not apply the world snapshot.', error)
      })
      return
    }

    pendingWorldSnapshotRef.current = snapshot
  }, [])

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

    const rootStyles = getComputedStyle(document.documentElement)
    const resolveColorToken = (token: string) =>
      rootStyles.getPropertyValue(token).trim()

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

    let mapDisposed = false
    let pointsOfInterestSourceListener:
      | ((event: { sourceId?: string }) => void)
      | null = null
    let pointsOfInterestLoadStarted = false
    let dungeonMapLoadStarted = false
    let dungeonMapReady = false
    let rangeAnimationStarted = false
    let stopPlayerRangeAnimation: () => void = () => undefined
    const resizeObserver =
      typeof ResizeObserver === 'undefined'
        ? null
        : new ResizeObserver(() => {
            map.resize()
          })

    resizeObserver?.observe(mapContainer)

    const poiMap = createPointOfInterestMap(map, initialPosition, positionRef)

    const dungeonMap = createDungeonMap(map, initialPosition, positionRef)

    const startRangeAnimation = () => {
      if (rangeAnimationStarted || mapDisposed) {
        return
      }

      rangeAnimationStarted = true
      stopPlayerRangeAnimation = startPlayerRangeAnimation({
        map,
        initialPosition,
        positionRef,
        isDisposed: () => mapDisposed,
        canInteractWithWorld,
        isDungeonMapReady: () => dungeonMapReady,
        shouldUpdateNearbyPoints: (position) =>
          poiMap.shouldUpdate(position) || dungeonMap.shouldUpdate(position),
        updateNearbyPoints: async (position) => {
          await Promise.all([
            poiMap.updateVisiblePointOfInterests(position),
            dungeonMap.updateVisibleDungeons(position)
          ])
        }
      })
    }

    map.once('load', () => {
      for (const layer of map.getStyle().layers ?? []) {
        if (layer.type === 'symbol') {
          map.setLayoutProperty(layer.id, 'visibility', 'none')
        }
      }

      applyMapPalette(map, resolveColorToken)
      addPlayerRangeLayer(map, initialPosition, resolveColorToken)
      addGameMapSources(map, initialPosition)

      if (ACCESS_POINTS_API_BASE_URL) {
        worldSnapshotHandlerRef.current = async (snapshot) => {
          const poiSource = map.getSource('pois') as GeoJSONSource | undefined
          const dungeonSource = map.getSource('dungeons') as
            | GeoJSONSource
            | undefined

          if (!poiSource || !dungeonSource) {
            throw new Error('World map sources are unavailable.')
          }

          await Promise.all([
            poiSource.setData(snapshot.accessPoints),
            dungeonSource.setData(snapshot.dungeons)
          ])
          await Promise.all([poiMap.load(), dungeonMap.load()])

          if (mapDisposed) {
            return
          }

          dungeonMapReady = true
          startRangeAnimation()
          setPointsOfInterestReady(true)
        }

        const pendingSnapshot = pendingWorldSnapshotRef.current

        if (pendingSnapshot) {
          pendingWorldSnapshotRef.current = null
          void worldSnapshotHandlerRef.current(pendingSnapshot)
        }
      } else {
        pointsOfInterestSourceListener = (event) => {
          if (mapDisposed) {
            return
          }

          if (
            event.sourceId === 'pois' &&
            !pointsOfInterestLoadStarted &&
            map.isSourceLoaded('pois')
          ) {
            pointsOfInterestLoadStarted = true
            void poiMap
              .load()
              .then(() => {
                if (mapDisposed) {
                  return
                }

                startRangeAnimation()
                setPointsOfInterestReady(true)
              })
              .catch((error: unknown) => {
                console.error('Could not load nearby Access Points.', error)

                if (!mapDisposed) {
                  startRangeAnimation()
                  setPointsOfInterestReady(true)
                }
              })
          }

          if (
            event.sourceId === 'dungeons' &&
            !dungeonMapLoadStarted &&
            map.isSourceLoaded('dungeons')
          ) {
            dungeonMapLoadStarted = true
            void dungeonMap
              .load()
              .then(() => {
                if (!mapDisposed) {
                  dungeonMapReady = true
                }
              })
              .catch((error: unknown) => {
                console.error('Could not load nearby dungeons.', error)
              })
          }
        }
        map.on('sourcedata', pointsOfInterestSourceListener)
        pointsOfInterestSourceListener({ sourceId: 'pois' })
        pointsOfInterestSourceListener({ sourceId: 'dungeons' })
      }

      addPointOfInterestLayers(map, resolveColorToken)
      addDungeonLayers(map, resolveColorToken)
      for (const layerId of [
        'dungeon-glow',
        'dungeon-shadow',
        'dungeon-marker'
      ]) {
        map.setLayoutProperty(layerId, 'visibility', 'none')
      }
      addSpawnTokenLayers(map, resolveColorToken)
      addPlayerPositionGlowLayer(map, resolveColorToken)
      addPlayerProfileMarker(map, resolveColorToken)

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
        isDisposed: () => mapDisposed,
        positionRef,
        canInteract: canInteractWithWorld,
        onSelect: (dungeon) => onDungeonSelectRef.current(dungeon)
      })

      void loadDigimonTokenImages({
        map,
        positionRef,
        tokensRef,
        isDisposed: () => mapDisposed,
        isClickSuppressed: mapBearingRotation.isClickSuppressed,
        canInteract: canInteractWithWorld,
        onEncounterSelect: (encounter) =>
          onEncounterSelectRef.current(encounter)
      })
        .then(() => {
          if (!mapDisposed) {
            setMapReady(true)
          }
        })
        .catch((imageError: unknown) => {
          if (mapDisposed) {
            return
          }

          console.error('Could not load Digimon art.', imageError)
          setMapReady(true)
        })
    })

    return () => {
      mapDisposed = true
      worldSnapshotHandlerRef.current = null
      pendingWorldSnapshotRef.current = null
      poiMap.dispose()
      dungeonMap.dispose()
      stopPlayerRangeAnimation()
      mapBearingRotation.cleanup()
      resizeObserver?.disconnect()
      if (pointsOfInterestSourceListener) {
        map.off('sourcedata', pointsOfInterestSourceListener)
      }
      map.remove()
      mapRef.current = null
      setMapReady(false)
      setPointsOfInterestReady(false)
    }
  }, [hasInitialPosition, canInteractWithWorld])

  return { mapContainerRef, mapRef, mapReady, pointsOfInterestReady, applyWorldSnapshot }
}
