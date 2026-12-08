import { type MutableRefObject, useEffect, useRef, useState } from 'react'


import {
  Map as MapLibreMap,
  setWorkerUrl
} from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'

import type {
  Coordinates,
  DigimonEncounter,
  PointOfInterest
} from '../../../Types'

import {
  DIGIMON_FALLBACK_ARTWORK,
  DIGIMON_SPECIES
} from '../../../Constants/Digimon.constants'
import {
  GAME_ZOOM,
  MAP_MAX_PITCH,
  MAP_MAX_ZOOM,
  MAP_MIN_ZOOM,
  MAP_PITCH,
  MAP_STYLE_URL,
  SPAWN_RADIUS_METERS
} from '../../../Constants/Game.constants'

import { getDistanceInMeters } from '../../Geo'
import { createPointOfInterestMap } from '../../Map/createPointOfInterestMap.helper'
import { startPlayerRangeAnimation } from '../../Map/startPlayerRangeAnimation.helper'
import { attachMapBearingRotation } from '../../Map/attachMapBearingRotation.helper'
import {
  addDungeonLayers,
  addGameMapSources,
  addPlayerPositionGlowLayer,
  addPlayerProfileMarker,
  addPlayerRangeLayer,
  addPointOfInterestLayers,
  addSpawnTokenLayers,
  applyMapPalette,
  getMarkerHit,
  isInsideCircle,
  loadMapImage,
  normalizePointCoordinates,
  normalizePointCoordinates,
  normalizePointTags
} from '../../Map'

setWorkerUrl(workerUrl)

const DIGIMON_MAP_SPRITE_PIXEL_RATIO = 3

type UseGameMapProps = {
  initialPosition: Coordinates | null
  positionRef: MutableRefObject<Coordinates | null>
  tokensRef: MutableRefObject<DigimonEncounter[]>
  onEncounterSelect: (encounter: DigimonEncounter) => void
  onPointOfInterestSelect: (point: PointOfInterest) => void
  onDungeonSelect: (dungeon: PointOfInterest) => void
}

export function useGameMap({
  initialPosition: playerPosition,
  positionRef,
  tokensRef,
  onEncounterSelect,
  onPointOfInterestSelect,
  onDungeonSelect
}: UseGameMapProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<MapLibreMap | null>(null)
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
    let stopPlayerRangeAnimation = () => undefined
    const resizeObserver =
      typeof ResizeObserver === 'undefined'
        ? null
        : new ResizeObserver(() => {
            map.resize()
          })

    resizeObserver?.observe(mapContainer)

    const poiMap = createPointOfInterestMap(map, initialPosition, positionRef)

    map.once('load', () => {
      for (const layer of map.getStyle().layers ?? []) {
        if (layer.type === 'symbol') {
          map.setLayoutProperty(layer.id, 'visibility', 'none')
        }
      }

      applyMapPalette(map, resolveColorToken)

      addPlayerRangeLayer(map, initialPosition, resolveColorToken)

      stopPlayerRangeAnimation = startPlayerRangeAnimation({
        map,
        initialPosition,
        positionRef,
        isDisposed: () => mapDisposed,
        shouldUpdateNearbyPoints: poiMap.shouldUpdate,
        updateNearbyPoints: poiMap.updateVisiblePointOfInterests
      })

      addGameMapSources(map, initialPosition)

      pointsOfInterestSourceListener = (event) => {
        if (
          mapDisposed ||
          pointsOfInterestLoadStarted ||
          event.sourceId !== 'pois' ||
          !map.isSourceLoaded('pois')
        ) {
          return
        }

        pointsOfInterestLoadStarted = true
        map.off('sourcedata', pointsOfInterestSourceListener!)
        pointsOfInterestSourceListener = null

        void poiMap
          .load()
          .then((hasPointsOfInterest) => {
            if (mapDisposed) {
              return
            }

            if (!hasPointsOfInterest) {
              for (const layerId of ['poi-glow', 'poi-marker']) {
                if (map.getLayer(layerId)) {
                  map.setLayoutProperty(layerId, 'visibility', 'none')
                }
              }
            }

            setPointsOfInterestReady(true)
          })
          .catch((error: unknown) => {
            console.error('Could not load nearby POIs.', error)

            if (!mapDisposed) {
              for (const layerId of ['poi-glow', 'poi-marker']) {
                if (map.getLayer(layerId)) {
                  map.setLayoutProperty(layerId, 'visibility', 'none')
                }
              }

              setPointsOfInterestReady(true)
            }
          })
      }
      map.on('sourcedata', pointsOfInterestSourceListener)

      addPointOfInterestLayers(map, resolveColorToken)

      addDungeonLayers(map, resolveColorToken)

      addSpawnTokenLayers(map, resolveColorToken)
      addPlayerPositionGlowLayer(map, resolveColorToken)
      addPlayerProfileMarker(map, resolveColorToken)

      map.on('mousemove', (event) => {
        const currentPosition = positionRef.current
        const pointerCoordinates = {
          latitude: event.lngLat.lat,
          longitude: event.lngLat.lng
        }
        const isInsideSpawnRadius =
          currentPosition !== null &&
          getDistanceInMeters(currentPosition, pointerCoordinates) <=
            SPAWN_RADIUS_METERS

        const markerHit = isInsideSpawnRadius
          ? getMarkerHit(
              map,
              [event.point.x, event.point.y],
              currentPosition,
              tokensRef.current
            )
          : null
        const pointOfInterestHit =
          isInsideSpawnRadius &&
          map.queryRenderedFeatures(event.point, {
            layers: ['poi-marker']
          }).length > 0
        const dungeonHit =
          map.queryRenderedFeatures(event.point, {
            layers: ['dungeon-marker']
          }).length > 0
        const playerMarkerHit = map.queryRenderedFeatures(event.point, {
          layers: ['player-position-marker']
        }).length > 0

        map.getCanvas().style.cursor =
          !playerMarkerHit &&
          (markerHit === 'token' || pointOfInterestHit || dungeonHit)
            ? 'pointer'
            : ''
      })

      map.on('click', 'poi-marker', (event) => {
        if (
          mapBearingRotation.isClickSuppressed() ||
          map.queryRenderedFeatures(event.point, {
            layers: ['player-position-marker', 'dungeon-marker']
          }).length > 0
        ) {
          return
        }

        const feature = event.features?.find(
          (item) => item.geometry.type === 'Point'
        )

        if (!feature || feature.geometry.type !== 'Point') {
          return
        }

        const properties = feature.properties ?? {}
        const originalCoordinates = normalizePointCoordinates(
          properties.originalCoordinates
        )
        const [longitude, latitude] =
          originalCoordinates ?? feature.geometry.coordinates
        const id = properties.id ?? feature.id
        const currentPosition = positionRef.current

        if (
          id === undefined ||
          id === null ||
          !currentPosition ||
          getDistanceInMeters(currentPosition, { latitude, longitude }) >
            SPAWN_RADIUS_METERS
        ) {
          return
        }

        onPointOfInterestSelectRef.current({
          id: String(id),
          name: String(properties.name ?? 'Unnamed POI'),
          category: String(properties.category ?? 'other'),
          categoryValue: String(properties.categoryValue ?? 'point'),
          available: properties.available === true,
          osmUrl: String(properties.osmUrl ?? ''),
          ...(typeof properties.imageUrl === 'string' && properties.imageUrl
            ? { imageUrl: properties.imageUrl }
            : {}),
          latitude,
          longitude,
          tags: normalizePointTags(properties.tags)
        })
      })

      map.on('click', 'dungeon-marker', async (event) => {
        if (
          mapBearingRotation.isClickSuppressed() ||
          map.queryRenderedFeatures(event.point, {
            layers: ['player-position-marker']
          }).length > 0
        ) {
          return
        }

        const feature = event.features?.find(
          (item) => item.geometry.type === 'Point'
        )

        if (!feature || feature.geometry.type !== 'Point') {
          return
        }

        const dungeonProperties = feature.properties ?? {}
        const poiId = String(dungeonProperties.poiId ?? '')

        if (!poiId) {
          return
        }

        let poiCollection = poiMap.getCollection()

        if (!poiCollection) {
          await poiMap.load()
          poiCollection = poiMap.getCollection()
        }

        if (mapDisposed) {
          return
        }

        const poiFeature = poiCollection?.features.find(
          (item) => String(item.properties?.id ?? item.id ?? '') === poiId
        )
        const poiProperties = poiFeature?.properties ?? {}
        const poiCoordinates =
          normalizePointCoordinates(poiProperties.originalCoordinates) ??
          (poiFeature?.geometry?.type === 'Point'
            ? normalizePointCoordinates(poiFeature.geometry.coordinates)
            : null) ??
          normalizePointCoordinates(feature.geometry.coordinates)

        if (!poiCoordinates) {
          return
        }

        const imageUrl =
          typeof poiProperties.imageUrl === 'string' && poiProperties.imageUrl
            ? poiProperties.imageUrl
            : typeof dungeonProperties.imageUrl === 'string' &&
                dungeonProperties.imageUrl
              ? dungeonProperties.imageUrl
              : undefined

        onDungeonSelectRef.current({
          id: String(poiProperties.id ?? poiId),
          name: String(
            poiProperties.name ?? dungeonProperties.poiName ?? 'Unnamed POI'
          ),
          category: String(
            poiProperties.category ?? dungeonProperties.poiCategory ?? 'other'
          ),
          categoryValue: String(
            poiProperties.categoryValue ??
              dungeonProperties.poiCategoryValue ??
              'point'
          ),
          available: poiProperties.available === true,
          osmUrl: String(poiProperties.osmUrl ?? ''),
          ...(imageUrl ? { imageUrl } : {}),
          latitude: poiCoordinates[1],
          longitude: poiCoordinates[0],
          tags: normalizePointTags(poiProperties.tags)
        })
      })

      const finishMapSetup = () => {
        setMapReady(true)
      }

      const loadDigimonTokenImages = async () => {
        const fallbackImage = await loadMapImage(DIGIMON_FALLBACK_ARTWORK)

        if (mapDisposed) {
          return
        }

        if (!fallbackImage) {
          finishMapSetup()
          return
        }

        map.addImage('digimon-token-fallback', fallbackImage, {
          pixelRatio: DIGIMON_MAP_SPRITE_PIXEL_RATIO
        })

        const speciesImages = await Promise.all(
          Object.values(DIGIMON_SPECIES).map(async (species) => ({
            speciesId: species.id,
            image: species.image ? await loadMapImage(species.image) : null
          }))
        )

        if (mapDisposed) {
          return
        }

        speciesImages.forEach(({ speciesId, image }) => {
          map.addImage(`digimon-token-${speciesId}`, image ?? fallbackImage, {
            pixelRatio: DIGIMON_MAP_SPRITE_PIXEL_RATIO
          })
        })

        map.addLayer({
          id: 'spawn-token-art',
          type: 'symbol',
          source: 'spawn-tokens',
          layout: {
            'icon-image': ['concat', 'digimon-token-', ['get', 'speciesId']],
            'icon-size': [
              'interpolate',
              ['linear'],
              ['zoom'],
              MAP_MIN_ZOOM,
              0.8,
              GAME_ZOOM,
              1,
              MAP_MAX_ZOOM,
              1.4
            ],
            'icon-anchor': 'center',
            'icon-allow-overlap': true,
            'icon-ignore-placement': true,
            'icon-padding': 0,
            'icon-rotation-alignment': 'viewport',
            'icon-pitch-alignment': 'viewport'
          },
          paint: {
            'icon-opacity': 1,
            'icon-opacity-transition': {
              duration: 200
            }
          }
        }, 'player-position-marker')

        map.on('click', 'spawn-token-art', (event) => {
          if (mapBearingRotation.consumeClickSuppression()) {
            return
          }

          if (
            map.queryRenderedFeatures(event.point, {
              layers: ['player-position-marker']
            }).length > 0
          ) {
            return
          }

          if (
            map.queryRenderedFeatures(event.point, {
              layers: ['poi-marker', 'dungeon-marker']
            }).length > 0
          ) {
            return
          }

          const currentPosition = positionRef.current
          const feature = event.features?.find(
            (item) => item.geometry.type === 'Point'
          )

          if (
            !currentPosition ||
            !feature ||
            feature.geometry.type !== 'Point'
          ) {
            return
          }

          const encounterId = feature.properties?.id

          if (typeof encounterId !== 'string') {
            return
          }

          const encounter = tokensRef.current.find(
            (token) => token.id === encounterId
          )

          if (!encounter) {
            return
          }

          const [longitude, latitude] = feature.geometry.coordinates
          const markerPoint = map.project([longitude, latitude])
          const clickPoint: [number, number] = [event.point.x, event.point.y]

          if (!isInsideCircle([markerPoint.x, markerPoint.y], clickPoint, 26)) {
            return
          }

          const clickCoordinates = {
            latitude: event.lngLat.lat,
            longitude: event.lngLat.lng
          }

          if (
            getDistanceInMeters(currentPosition, clickCoordinates) >
            SPAWN_RADIUS_METERS
          ) {
            return
          }

          onEncounterSelectRef.current(encounter)
        })

        for (const layerId of [
          'spawn-token-fallback-outline',
          'spawn-token-fallback-body',
          'spawn-token-fallback-core'
        ]) {
          map.setLayoutProperty(layerId, 'visibility', 'none')
        }

        finishMapSetup()
      }

      void loadDigimonTokenImages().catch((imageError: unknown) => {
        if (mapDisposed) {
          return
        }

        console.error('Could not load Digimon art.', imageError)
        finishMapSetup()
      })
    })

    return () => {
      mapDisposed = true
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
  }, [hasInitialPosition])

  return { mapContainerRef, mapRef, mapReady, pointsOfInterestReady }
}
