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
  points: IndexedPointOfInterest[],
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
}

export function useGameMap({
  initialPosition: playerPosition,
  positionRef,
  tokensRef,
  onEncounterSelect,
  onPointOfInterestSelect
}: UseGameMapProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<MapLibreMap | null>(null)
  const onEncounterSelectRef = useRef(onEncounterSelect)
  const onPointOfInterestSelectRef = useRef(onPointOfInterestSelect)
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
      scrollZoom: true,
      boxZoom: false,
      dragRotate: false,
      keyboard: false,
      doubleClickZoom: false,
      touchZoomRotate: true,
      touchPitch: false,
      attributionControl: false
    })

    mapRef.current = map

    const canvas = map.getCanvas()
    let pointerStart: {
      id: number
      x: number
      y: number
      lastX: number
    } | null = null
    let isHorizontalRotation = false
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
      isHorizontalRotation = false
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (!pointerStart || pointerStart.id !== event.pointerId) {
        return
      }

      const deltaX = event.clientX - pointerStart.lastX
      const totalX = event.clientX - pointerStart.x
      const totalY = event.clientY - pointerStart.y

      if (!isHorizontalRotation) {
        if (Math.abs(totalX) < 6 || Math.abs(totalX) <= Math.abs(totalY)) {
          return
        }

        isHorizontalRotation = true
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
    let gymsSourceListener:
      | ((event: { sourceId?: string }) => void)
      | null = null
    let pointOfInterestCollection: MapPointFeatureCollection | null = null
    let gymCollection: MapPointFeatureCollection | null = null
    let indexedPointOfInterests: IndexedMapPoint[] = []
    let indexedGyms: IndexedMapPoint[] = []
    let lastPointOfInterestPosition: Coordinates | null = null
    let lastGymPosition: Coordinates | null = null
    let lastVisiblePointOfInterestIds: string | null = null
    let lastVisibleGymIds: string | null = null
    let pointsOfInterestLoadStarted = false
    let gymsLoadStarted = false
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

    const updateVisibleGyms = (center: Coordinates) => {
      if (!gymCollection) {
        return Promise.resolve()
      }

      if (
        lastGymPosition &&
        getDistanceInMeters(lastGymPosition, center) < 0.25
      ) {
        return Promise.resolve()
      }

      const latitudeSearchRadius = SPAWN_RADIUS_METERS / 110000
      const firstIndex = findFirstPointAtLatitude(
        indexedGyms,
        center.latitude - latitudeSearchRadius
      )
      const afterLastIndex = findFirstPointAtLatitude(
        indexedGyms,
        center.latitude + latitudeSearchRadius
      )
      const visibleGyms = indexedGyms
        .slice(firstIndex, afterLastIndex)
        .filter(
          (gym) =>
            getDistanceInMeters(center, {
              latitude: gym.latitude,
              longitude: gym.longitude
            }) <= SPAWN_RADIUS_METERS
        )
      const visibleGymIds = visibleGyms
        .map(({ feature }) =>
          String(feature.properties?.gymId ?? feature.id ?? '')
        )
        .join('|')

      lastGymPosition = center

      if (visibleGymIds === lastVisibleGymIds) {
        return Promise.resolve()
      }

      lastVisibleGymIds = visibleGymIds

      const source = map.getSource('gyms') as GeoJSONSource | undefined

      if (!source) {
        return Promise.resolve()
      }

      return source.setData({
        ...gymCollection,
        features: visibleGyms.map(({ feature, latitude, longitude }) => ({
          ...feature,
          properties: {
            ...(feature.properties ?? {}),
            available: feature.properties?.available ?? true,
            originalCoordinates: JSON.stringify([longitude, latitude])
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

          if (
            gymCollection &&
            (!lastGymPosition ||
              getDistanceInMeters(lastGymPosition, currentPosition) >= 0.25)
          ) {
            void updateVisibleGyms(currentPosition).catch(
              (error: unknown) => {
                console.error('Could not update nearby gyms.', error)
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

      map.addSource('gyms', {
        type: 'geojson',
        data: '/data/gyms.geojson',
        promoteId: 'gymId'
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

      gymsSourceListener = (event) => {
        if (
          mapDisposed ||
          gymsLoadStarted ||
          event.sourceId !== 'gyms' ||
          !map.isSourceLoaded('gyms')
        ) {
          return
        }

        gymsLoadStarted = true
        map.off('sourcedata', gymsSourceListener!)
        gymsSourceListener = null

        const loadNearbyGyms = async () => {
          try {
            const source = map.getSource('gyms') as
              | GeoJSONSource
              | undefined

            if (!source) {
              throw new Error('The gym map source is unavailable.')
            }

            const sourceData = await source.getData()

            if (mapDisposed || sourceData.type !== 'FeatureCollection') {
              return
            }

            gymCollection = sourceData
            indexedGyms = sourceData.features.flatMap((feature) => {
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
            })
            indexedGyms.sort(
              (first, second) => first.latitude - second.latitude
            )

            await updateVisibleGyms(positionRef.current ?? initialPosition)
          } catch (error) {
            console.error('Could not load nearby gyms.', error)

            if (!mapDisposed) {
              for (const layerId of ['gym-glow', 'gym-marker']) {
                if (map.getLayer(layerId)) {
                  map.setLayoutProperty(layerId, 'visibility', 'none')
                }
              }
            }
          }
        }

        void loadNearbyGyms()
      }
      map.on('sourcedata', gymsSourceListener)

      const poiAvailable: ExpressionSpecification = [
        'boolean',
        ['feature-state', 'available'],
        ['get', 'available']
      ]
      const poiColor: ExpressionSpecification = [
        'case',
        ['==', poiAvailable, true],
        resolveColorToken('--palette-yellow'),
        resolveColorToken('--palette-red')
      ]

      map.addLayer({
        id: 'poi-glow',
        type: 'circle',
        source: 'pois',
        paint: {
          'circle-radius': 13,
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
          'circle-radius': 7,
          'circle-color': poiColor
        }
      })

      const gymAvailable: ExpressionSpecification = [
        'boolean',
        ['feature-state', 'available'],
        ['get', 'available', true]
      ]
      const gymColor: ExpressionSpecification = [
        'case',
        ['==', gymAvailable, true],
        resolveColorToken('--palette-yellow'),
        resolveColorToken('--palette-red')
      ]

      map.addLayer({
        id: 'gym-glow',
        type: 'circle',
        source: 'gyms',
        paint: {
          'circle-radius': 13,
          'circle-color': gymColor,
          'circle-opacity': 0.24,
          'circle-blur': 0.7
        }
      })

      map.addLayer({
        id: 'gym-marker',
        type: 'circle',
        source: 'gyms',
        paint: {
          'circle-radius': 7,
          'circle-color': gymColor
        }
      })

      map.addLayer({
        id: 'spawn-token-glow',
        type: 'circle',
        source: 'spawn-tokens',
        paint: {
          'circle-radius': 12,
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
          'circle-radius': 9,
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
          'circle-radius': 7,
          'circle-color': resolveColorToken('--palette-yellow'),
          'circle-stroke-color': resolveColorToken('--palette-navy'),
          'circle-stroke-width': 1
        }
      })

      map.addLayer({
        id: 'spawn-token-fallback-core',
        type: 'circle',
        source: 'spawn-tokens',
        paint: {
          'circle-radius': 4,
          'circle-color': resolveColorToken('--palette-orange')
        }
      })

      map.addLayer({
        id: 'player-position-glow',
        type: 'circle',
        source: 'player-position',
        paint: {
          'circle-radius': 22,
          'circle-color': resolveColorToken('--palette-yellow'),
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
        playerMarkerContext.fillStyle = resolveColorToken('--palette-yellow')
        playerMarkerContext.beginPath()
        playerMarkerContext.arc(
          playerMarkerSize / 2,
          playerMarkerSize / 2,
          35,
          0,
          Math.PI * 2
        )
        playerMarkerContext.fill()

        playerMarkerContext.fillStyle = resolveColorToken('--palette-white')
        playerMarkerContext.beginPath()
        playerMarkerContext.arc(
          playerMarkerSize / 2,
          27,
          8,
          0,
          Math.PI * 2
        )
        playerMarkerContext.fill()

        playerMarkerContext.beginPath()
        playerMarkerContext.moveTo(19, 58)
        playerMarkerContext.bezierCurveTo(20, 47, 27, 42, 38, 42)
        playerMarkerContext.bezierCurveTo(49, 42, 56, 47, 57, 58)
        playerMarkerContext.closePath()
        playerMarkerContext.fill()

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
            'icon-size': 1,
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

        map.getCanvas().style.cursor =
          markerHit || pointOfInterestHit ? 'pointer' : ''
      })

      map.on('click', 'poi-marker', (event) => {
        if (suppressNextTokenClick) {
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

      const finishMapSetup = () => {
        setMapReady(true)
      }

      const tokenImage = new Image()
      tokenImage.decoding = 'async'
      tokenImage.onload = () => {
        if (mapDisposed) {
          return
        }

        const spriteSize = 153
        const canvas = document.createElement('canvas')
        canvas.width = spriteSize
        canvas.height = spriteSize

        const context = canvas.getContext('2d')

        if (!context) {
          finishMapSetup()
          return
        }

        context.imageSmoothingEnabled = true
        context.imageSmoothingQuality = 'high'
        context.drawImage(tokenImage, 0, 0, spriteSize, spriteSize)

        map.addImage(
          'digimon-token-art',
          context.getImageData(0, 0, spriteSize, spriteSize),
          { pixelRatio: 3 }
        )

        map.addLayer({
          id: 'spawn-token-art',
          type: 'symbol',
          source: 'spawn-tokens',
          layout: {
            'icon-image': 'digimon-token-art',
            'icon-size': 1,
            'icon-anchor': 'center',
            'icon-allow-overlap': true,
            'icon-ignore-placement': true,
            'icon-padding': 0,
            'icon-rotation-alignment': 'viewport',
            'icon-pitch-alignment': 'viewport'
          }
        })

        map.on('click', 'spawn-token-art', (event) => {
          if (suppressNextTokenClick) {
            suppressNextTokenClick = false
            return
          }

          if (
            map.queryRenderedFeatures(event.point, {
              layers: ['poi-marker']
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

      tokenImage.onerror = (imageError) => {
        if (mapDisposed) {
          return
        }

        console.error('Could not load Digimon art.', imageError)
        finishMapSetup()
      }
      tokenImage.src = '/digimons/dorimon.webp'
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
      if (gymsSourceListener) {
        map.off('sourcedata', gymsSourceListener)
      }
      map.remove()
      mapRef.current = null
      setMapReady(false)
      setPointsOfInterestReady(false)
    }
  }, [hasInitialPosition])

  return { mapContainerRef, mapRef, mapReady, pointsOfInterestReady }
}
