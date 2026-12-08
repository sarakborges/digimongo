import { type MutableRefObject, useEffect, useRef, useState } from 'react'

import {
  type ExpressionSpecification,
  type GeoJSONSource,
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

import {
  createPointCollection,
  createRadiusPolygon,
  getDistanceInMeters
} from '../../Geo'
import { applyMapPalette, getMarkerHit, isInsideCircle } from '../../Map'

setWorkerUrl(workerUrl)

const DIGIMON_MAP_SPRITE_SIZE = 153
const DIGIMON_MAP_SPRITE_PIXEL_RATIO = 3

function loadMapImage(source: string): Promise<ImageData | null> {
  return new Promise((resolve) => {
    const image = new Image()
    image.decoding = 'async'
    image.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = DIGIMON_MAP_SPRITE_SIZE
      canvas.height = DIGIMON_MAP_SPRITE_SIZE
      const context = canvas.getContext('2d')

      if (!context) {
        resolve(null)
        return
      }

      const sourceWidth = image.naturalWidth || image.width
      const sourceHeight = image.naturalHeight || image.height
      const scale = Math.min(
        DIGIMON_MAP_SPRITE_SIZE / sourceWidth,
        DIGIMON_MAP_SPRITE_SIZE / sourceHeight
      )
      const width = sourceWidth * scale
      const height = sourceHeight * scale

      context.imageSmoothingEnabled = true
      context.imageSmoothingQuality = 'high'
      context.drawImage(
        image,
        (DIGIMON_MAP_SPRITE_SIZE - width) / 2,
        (DIGIMON_MAP_SPRITE_SIZE - height) / 2,
        width,
        height
      )

      resolve(
        context.getImageData(
          0,
          0,
          DIGIMON_MAP_SPRITE_SIZE,
          DIGIMON_MAP_SPRITE_SIZE
        )
      )
    }
    image.onerror = () => resolve(null)
    image.src = source
  })
}

function normalizePointCoordinates(
  value: unknown
): [number, number] | null {
  let coordinates = value

  if (typeof coordinates === 'string') {
    try {
      coordinates = JSON.parse(coordinates)
    } catch {
      return null
    }
  }

  if (
    !Array.isArray(coordinates) ||
    coordinates.length < 2 ||
    !Number.isFinite(Number(coordinates[0])) ||
    !Number.isFinite(Number(coordinates[1]))
  ) {
    return null
  }

  return [Number(coordinates[0]), Number(coordinates[1])]
}

function normalizePointTags(value: unknown): Record<string, string> {
  if (typeof value === 'string') {
    try {
      return normalizePointTags(JSON.parse(value))
    } catch {
      return {}
    }
  }

  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return {}
  }

  return Object.fromEntries(
    Object.entries(value).filter(
      (entry): entry is [string, string] => typeof entry[1] === 'string'
    )
  )
}

type MapPointFeatureCollection = Extract<
  Awaited<ReturnType<GeoJSONSource['getData']>>,
  { type: 'FeatureCollection' }
>

type IndexedMapPoint = {
  feature: MapPointFeatureCollection['features'][number]
  latitude: number
  longitude: number
}

function findFirstPointAtLatitude(
  points: IndexedMapPoint[],
  latitude: number
): number {
  let lowerBound = 0
  let upperBound = points.length

  while (lowerBound < upperBound) {
    const middle = Math.floor((lowerBound + upperBound) / 2)

    if (points[middle].latitude < latitude) {
      lowerBound = middle + 1
    } else {
      upperBound = middle
    }
  }

  return lowerBound
}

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

    const canvas = map.getCanvas()
    canvas.style.touchAction = 'none'
    let pointerStart: {
      id: number
      x: number
      y: number
      lastX: number
    } | null = null
    let isDragging = false
    let suppressNextTokenClick = false
    let clickSuppressionTimeout: ReturnType<typeof setTimeout> | null = null

    const handlePointerDown = (event: PointerEvent) => {
      if (
        !event.isPrimary ||
        (event.pointerType === 'mouse' && event.button !== 0)
      ) {
        return
      }

      pointerStart = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        lastX: event.clientX
      }
      isDragging = false

      if (canvas.setPointerCapture) {
        canvas.setPointerCapture(event.pointerId)
      }
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (!pointerStart || pointerStart.id !== event.pointerId) {
        return
      }

      const deltaX = event.clientX - pointerStart.lastX
      const totalX = event.clientX - pointerStart.x
      const totalY = event.clientY - pointerStart.y

      if (!isDragging) {
        if (Math.hypot(totalX, totalY) < 6) {
          return
        }

        isDragging = true
        suppressNextTokenClick = true
      }

      map.setBearing(map.getBearing() + deltaX * 0.5)
      pointerStart.lastX = event.clientX
      event.preventDefault()
    }

    const handlePointerEnd = (event: PointerEvent) => {
      if (!pointerStart || pointerStart.id !== event.pointerId) {
        return
      }

      pointerStart = null

      if (canvas.hasPointerCapture?.(event.pointerId)) {
        canvas.releasePointerCapture(event.pointerId)
      }

      if (clickSuppressionTimeout !== null) {
        clearTimeout(clickSuppressionTimeout)
      }

      clickSuppressionTimeout = setTimeout(() => {
        suppressNextTokenClick = false
        clickSuppressionTimeout = null
      }, 300)
    }

    canvas.addEventListener('pointerdown', handlePointerDown)
    canvas.addEventListener('pointermove', handlePointerMove)
    canvas.addEventListener('pointerup', handlePointerEnd)
    canvas.addEventListener('pointercancel', handlePointerEnd)

    let mapDisposed = false
    let pointsOfInterestSourceListener:
      | ((event: { sourceId?: string }) => void)
      | null = null
    let pointOfInterestCollection: MapPointFeatureCollection | null = null
    let indexedPointOfInterests: IndexedMapPoint[] = []
    let lastPointOfInterestPosition: Coordinates | null = null
    let lastVisiblePointOfInterestIds: string | null = null
    let pointsOfInterestLoadStarted = false
    let rangeAnimationFrame = 0

    const updateVisiblePointOfInterests = (center: Coordinates) => {
      if (!pointOfInterestCollection) {
        return Promise.resolve()
      }

      if (
        lastPointOfInterestPosition &&
        getDistanceInMeters(lastPointOfInterestPosition, center) < 0.25
      ) {
        return Promise.resolve()
      }

      const latitudeSearchRadius = SPAWN_RADIUS_METERS / 110000
      const firstIndex = findFirstPointAtLatitude(
        indexedPointOfInterests,
        center.latitude - latitudeSearchRadius
      )
      const afterLastIndex = findFirstPointAtLatitude(
        indexedPointOfInterests,
        center.latitude + latitudeSearchRadius
      )
      const visiblePoints = indexedPointOfInterests
        .slice(firstIndex, afterLastIndex)
        .filter(
          (point) =>
            getDistanceInMeters(center, {
              latitude: point.latitude,
              longitude: point.longitude
            }) <= SPAWN_RADIUS_METERS
        )
      const visibleIds = visiblePoints.map(({ feature }) =>
        String(feature.properties?.id ?? feature.id ?? '')
      )
      const visiblePointOfInterestIds = visibleIds.join('|')

      lastPointOfInterestPosition = center

      if (visiblePointOfInterestIds === lastVisiblePointOfInterestIds) {
        return Promise.resolve()
      }

      lastVisiblePointOfInterestIds = visiblePointOfInterestIds

      const source = map.getSource('pois') as GeoJSONSource | undefined

      if (!source) {
        return Promise.resolve()
      }

      return source.setData({
        ...pointOfInterestCollection,
        features: visiblePoints.map(({ feature, latitude, longitude }) => ({
          ...feature,
          properties: {
            ...(feature.properties ?? {}),
            originalCoordinates: JSON.stringify([longitude, latitude]),
            tags:
              typeof feature.properties?.tags === 'string'
                ? feature.properties.tags
                : JSON.stringify(feature.properties?.tags ?? {})
          }
        }))
      })
    }

    const resizeObserver =
      typeof ResizeObserver === 'undefined'
        ? null
        : new ResizeObserver(() => {
            map.resize()
          })

    resizeObserver?.observe(mapContainer)

    map.once('load', () => {
      for (const layer of map.getStyle().layers ?? []) {
        if (layer.type === 'symbol') {
          map.setLayoutProperty(layer.id, 'visibility', 'none')
        }
      }

      applyMapPalette(map, resolveColorToken)

      map.addSource('player-range', {
        type: 'geojson',
        data: createRadiusPolygon(initialPosition, 0.1)
      })

      map.addLayer({
        id: 'player-range-fill',
        type: 'fill',
        source: 'player-range',
        paint: {
          'fill-color': resolveColorToken('--palette-blue'),
          'fill-opacity': 0.24
        }
      })

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
      let lastRangeFrame = 0
      const rangeAnimationStartedAt = performance.now()

      const animatePlayerRange = (timestamp: number) => {
        if (mapDisposed) {
          return
        }

        if (timestamp - lastRangeFrame >= 33) {
          const animationDuration = prefersReducedMotion ? 2600 : 1800
          const expansionDuration = prefersReducedMotion ? 1800 : 1200
          const pulseDuration = prefersReducedMotion ? 0 : 180
          const fadeDuration =
            animationDuration - expansionDuration - pulseDuration
          const elapsed =
            (timestamp - rangeAnimationStartedAt) % animationDuration
          const expansionProgress = Math.min(elapsed / expansionDuration, 1)
          const pulseStarted = elapsed >= expansionDuration
          const fadeStarted = elapsed >= expansionDuration + pulseDuration
          const pulseProgress =
            pulseStarted && !fadeStarted
              ? (elapsed - expansionDuration) / pulseDuration
              : 0
          const pulseIntensity = Math.sin(pulseProgress * Math.PI)
          const fadeProgress = fadeStarted
            ? (elapsed - expansionDuration - pulseDuration) / fadeDuration
            : 0
          const easedFadeProgress =
            fadeProgress * fadeProgress * (3 - 2 * fadeProgress)
          const rangeOpacity = 1 - easedFadeProgress
          const currentPosition = positionRef.current ?? initialPosition
          const rangeSource = map.getSource('player-range') as
            GeoJSONSource | undefined

          if (
            pointOfInterestCollection &&
            (!lastPointOfInterestPosition ||
              getDistanceInMeters(
                lastPointOfInterestPosition,
                currentPosition
              ) >= 0.25)
          ) {
            void updateVisiblePointOfInterests(currentPosition).catch(
              (error: unknown) => {
                console.error('Could not update nearby POIs.', error)
              }
            )
          }

          rangeSource?.setData(
            createRadiusPolygon(
              currentPosition,
              Math.max(0.1, SPAWN_RADIUS_METERS * expansionProgress)
            )
          )
          map.setPaintProperty(
            'player-range-fill',
            'fill-opacity',
            (0.24 + pulseIntensity * 0.08) * rangeOpacity
          )

          lastRangeFrame = timestamp
        }

        rangeAnimationFrame = requestAnimationFrame(animatePlayerRange)
      }

      rangeAnimationFrame = requestAnimationFrame(animatePlayerRange)

      map.addSource('player-position', {
        type: 'geojson',
        data: createPointCollection([{ id: 'player', ...initialPosition }])
      })

      map.addSource('spawn-tokens', {
        type: 'geojson',
        data: createPointCollection([])
      })

      map.addSource('pois', {
        type: 'geojson',
        data: '/data/pois.geojson',
        promoteId: 'id'
      })

      map.addSource('dungeons', {
        type: 'geojson',
        data: '/data/dungeons.geojson',
        promoteId: 'dungeonId'
      })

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

        const loadNearbyPointsOfInterest = async () => {
          try {
            const source = map.getSource('pois') as
              | GeoJSONSource
              | undefined

            if (!source) {
              throw new Error('The POI map source is unavailable.')
            }

            const sourceData = await source.getData()

            if (mapDisposed || sourceData.type !== 'FeatureCollection') {
              return
            }

            pointOfInterestCollection = sourceData
            indexedPointOfInterests = sourceData.features.flatMap(
              (feature) => {
                if (!feature.geometry || feature.geometry.type !== 'Point') {
                  return []
                }

                const coordinates =
                  normalizePointCoordinates(
                    feature.properties?.originalCoordinates
                  ) ??
                  normalizePointCoordinates(feature.geometry.coordinates)

                if (!coordinates) {
                  return []
                }

                return [
                  {
                    feature,
                    longitude: coordinates[0],
                    latitude: coordinates[1]
                  }
                ]
              }
            )
            indexedPointOfInterests.sort(
              (first, second) => first.latitude - second.latitude
            )

            await updateVisiblePointOfInterests(
              positionRef.current ?? initialPosition
            )

            if (!mapDisposed) {
              setPointsOfInterestReady(true)
            }
          } catch (error) {
            console.error('Could not load nearby POIs.', error)

            if (!mapDisposed) {
              for (const layerId of ['poi-glow', 'poi-marker']) {
                if (map.getLayer(layerId)) {
                  map.setLayoutProperty(layerId, 'visibility', 'none')
                }
              }

              setPointsOfInterestReady(true)
            }
          }
        }

        void loadNearbyPointsOfInterest()
      }
      map.on('sourcedata', pointsOfInterestSourceListener)

      const poiAvailable: ExpressionSpecification = [
        'boolean',
        ['feature-state', 'available'],
        ['get', 'available']
      ]
      const poiColor: ExpressionSpecification = [
        'case',
        ['==', poiAvailable, true],
        resolveColorToken('--palette-blue'),
        resolveColorToken('--palette-red')
      ]

      map.addLayer({
        id: 'poi-glow',
        type: 'circle',
        source: 'pois',
        paint: {
          'circle-radius': [
            'interpolate',
            ['linear'],
            ['zoom'],
            MAP_MIN_ZOOM,
            10,
            GAME_ZOOM,
            13,
            MAP_MAX_ZOOM,
            18
          ],
          'circle-color': poiColor,
          'circle-opacity': 0.24,
          'circle-blur': 0.7
        }
      })

      map.addLayer({
        id: 'poi-marker',
        type: 'circle',
        source: 'pois',
        paint: {
          'circle-radius': [
            'interpolate',
            ['linear'],
            ['zoom'],
            MAP_MIN_ZOOM,
            5,
            GAME_ZOOM,
            7,
            MAP_MAX_ZOOM,
            10
          ],
          'circle-color': poiColor
        }
      })

      const dungeonColor = resolveColorToken('--palette-lilac')

      map.addLayer({
        id: 'dungeon-glow',
        type: 'circle',
        source: 'dungeons',
        paint: {
          'circle-radius': [
            'interpolate',
            ['linear'],
            ['zoom'],
            MAP_MIN_ZOOM,
            10,
            GAME_ZOOM,
            13,
            MAP_MAX_ZOOM,
            18
          ],
          'circle-color': dungeonColor,
          'circle-opacity': 0.24,
          'circle-blur': 0.7
        }
      })

      map.addLayer({
        id: 'dungeon-marker',
        type: 'circle',
        source: 'dungeons',
        paint: {
          'circle-radius': [
            'interpolate',
            ['linear'],
            ['zoom'],
            MAP_MIN_ZOOM,
            5,
            GAME_ZOOM,
            7,
            MAP_MAX_ZOOM,
            10
          ],
          'circle-color': dungeonColor
        }
      })

      map.addLayer({
        id: 'spawn-token-glow',
        type: 'circle',
        source: 'spawn-tokens',
        paint: {
          'circle-radius': [
            'interpolate',
            ['linear'],
            ['zoom'],
            MAP_MIN_ZOOM,
            9,
            GAME_ZOOM,
            12,
            MAP_MAX_ZOOM,
            16
          ],
          'circle-color': resolveColorToken('--palette-blue'),
          'circle-opacity': 0.28,
          'circle-blur': 0.65
        }
      })

      map.addLayer({
        id: 'spawn-token-fallback-outline',
        type: 'circle',
        source: 'spawn-tokens',
        paint: {
          'circle-radius': [
            'interpolate',
            ['linear'],
            ['zoom'],
            MAP_MIN_ZOOM,
            6.5,
            GAME_ZOOM,
            9,
            MAP_MAX_ZOOM,
            12
          ],
          'circle-color': resolveColorToken('--palette-navy'),
          'circle-stroke-color': resolveColorToken('--palette-blue'),
          'circle-stroke-width': 1.5
        }
      })

      map.addLayer({
        id: 'spawn-token-fallback-body',
        type: 'circle',
        source: 'spawn-tokens',
        paint: {
          'circle-radius': [
            'interpolate',
            ['linear'],
            ['zoom'],
            MAP_MIN_ZOOM,
            5,
            GAME_ZOOM,
            7,
            MAP_MAX_ZOOM,
            10
          ],
          'circle-color': resolveColorToken('--palette-blue'),
          'circle-stroke-color': resolveColorToken('--palette-navy'),
          'circle-stroke-width': 1
        }
      })

      map.addLayer({
        id: 'spawn-token-fallback-core',
        type: 'circle',
        source: 'spawn-tokens',
        paint: {
          'circle-radius': [
            'interpolate',
            ['linear'],
            ['zoom'],
            MAP_MIN_ZOOM,
            3,
            GAME_ZOOM,
            4,
            MAP_MAX_ZOOM,
            5
          ],
          'circle-color': resolveColorToken('--palette-orange')
        }
      })

      map.addLayer({
        id: 'player-position-glow',
        type: 'circle',
        source: 'player-position',
        paint: {
          'circle-radius': [
            'interpolate',
            ['linear'],
            ['zoom'],
            MAP_MIN_ZOOM,
            17,
            GAME_ZOOM,
            22,
            MAP_MAX_ZOOM,
            30
          ],
          'circle-color': resolveColorToken('--palette-blue'),
          'circle-opacity': 0.28,
          'circle-blur': 0.7
        }
      })

      const playerMarkerSize = 76
      const playerMarkerCanvas = document.createElement('canvas')
      playerMarkerCanvas.width = playerMarkerSize
      playerMarkerCanvas.height = playerMarkerSize
      const playerMarkerContext = playerMarkerCanvas.getContext('2d')

      if (playerMarkerContext) {
        playerMarkerContext.fillStyle = resolveColorToken('--palette-blue')
        playerMarkerContext.beginPath()
        playerMarkerContext.arc(
          playerMarkerSize / 2,
          playerMarkerSize / 2,
          playerMarkerSize / 2,
          0,
          Math.PI * 2
        )
        playerMarkerContext.fill()

        const playerUserIcon = new Path2D(
          'M224 256A128 128 0 1 0 224 0a128 128 0 1 0 0 256zm-45.7 48C79.8 304 0 383.8 0 482.3 0 498.7 13.3 512 29.7 512h388.6c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3h-91.4z'
        )

        playerMarkerContext.save()
        playerMarkerContext.translate(
          (playerMarkerSize - 32) / 2,
          (playerMarkerSize - (32 * 512) / 448) / 2
        )
        playerMarkerContext.scale(32 / 448, 32 / 448)
        playerMarkerContext.fillStyle = resolveColorToken('--palette-white')
        playerMarkerContext.fill(playerUserIcon)
        playerMarkerContext.restore()

        map.addImage(
          'player-profile-marker',
          playerMarkerContext.getImageData(
            0,
            0,
            playerMarkerSize,
            playerMarkerSize
          ),
          { pixelRatio: 2 }
        )

        map.addLayer({
          id: 'player-position-marker',
          type: 'symbol',
          source: 'player-position',
          layout: {
            'icon-image': 'player-profile-marker',
            'icon-size': [
              'interpolate',
              ['linear'],
              ['zoom'],
              MAP_MIN_ZOOM,
              0.75,
              GAME_ZOOM,
              1,
              MAP_MAX_ZOOM,
              1.35
            ],
            'icon-anchor': 'center',
            'icon-allow-overlap': true,
            'icon-ignore-placement': true,
            'icon-padding': 0,
            'icon-rotation-alignment': 'viewport',
            'icon-pitch-alignment': 'viewport'
          }
        })
      }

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
          suppressNextTokenClick ||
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
          suppressNextTokenClick ||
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

        let poiCollection = pointOfInterestCollection

        if (!poiCollection) {
          const source = map.getSource('pois') as GeoJSONSource | undefined

          if (source) {
            const sourceData = await source.getData()

            if (sourceData.type === 'FeatureCollection') {
              poiCollection = sourceData
              pointOfInterestCollection = sourceData
            }
          }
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
          if (suppressNextTokenClick) {
            suppressNextTokenClick = false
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
      cancelAnimationFrame(rangeAnimationFrame)
      canvas.removeEventListener('pointerdown', handlePointerDown)
      canvas.removeEventListener('pointermove', handlePointerMove)
      canvas.removeEventListener('pointerup', handlePointerEnd)
      canvas.removeEventListener('pointercancel', handlePointerEnd)
      if (clickSuppressionTimeout !== null) {
        clearTimeout(clickSuppressionTimeout)
      }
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
