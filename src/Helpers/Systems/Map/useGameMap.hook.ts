import { useEffect, useRef, useState, type MutableRefObject } from 'react'

import { Map as MapLibreMap, setWorkerUrl, type GeoJSONSource } from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'

import type { Coordinates, DigimonEncounter } from '../../../Types'

import {
  GAME_ZOOM,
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

type UseGameMapProps = {
  initialPosition: Coordinates | null
  positionRef: MutableRefObject<Coordinates | null>
  tokensRef: MutableRefObject<DigimonEncounter[]>
  onEncounterSelect: (encounter: DigimonEncounter) => void
}

export function useGameMap({
  initialPosition: playerPosition,
  positionRef,
  tokensRef,
  onEncounterSelect
}: UseGameMapProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<MapLibreMap | null>(null)
  const onEncounterSelectRef = useRef(onEncounterSelect)
  const [mapReady, setMapReady] = useState(false)
  const hasInitialPosition = playerPosition !== null

  useEffect(() => {
    onEncounterSelectRef.current = onEncounterSelect
  }, [onEncounterSelect])

  useEffect(() => {
    const mapContainer = mapContainerRef.current

    if (!hasInitialPosition || !playerPosition || !mapContainer) {
      return
    }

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
      interactive: true,
      dragPan: false,
      scrollZoom: false,
      boxZoom: false,
      dragRotate: false,
      keyboard: false,
      doubleClickZoom: false,
      touchZoomRotate: false,
      touchPitch: false,
      attributionControl: false
    })

    mapRef.current = map
    let mapDisposed = false
    let rangeAnimationFrame = 0

    const resizeObserver =
      typeof ResizeObserver === 'undefined'
        ? null
        : new ResizeObserver(() => map.resize())

    resizeObserver?.observe(mapContainer)

    map.once('load', () => {
      for (const layer of map.getStyle().layers ?? []) {
        if (layer.type === 'symbol') {
          map.setLayoutProperty(layer.id, 'visibility', 'none')
        }
      }

      applyMapPalette(map)

      map.addSource('player-range', {
        type: 'geojson',
        data: createRadiusPolygon(initialPosition, 0.1)
      })

      map.addLayer({
        id: 'player-range-fill',
        type: 'fill',
        source: 'player-range',
        paint: {
          'fill-color': '#0875c9',
          'fill-opacity': 0.035
        }
      })

      map.addLayer({
        id: 'player-range-glow',
        type: 'line',
        source: 'player-range',
        paint: {
          'line-color': '#0875c9',
          'line-width': 12,
          'line-opacity': 0.18,
          'line-blur': 4
        }
      })

      map.addLayer({
        id: 'player-range-base',
        type: 'line',
        source: 'player-range',
        paint: {
          'line-color': '#081a35',
          'line-width': 5,
          'line-opacity': 0.88
        }
      })

      map.addLayer({
        id: 'player-range-outline',
        type: 'line',
        source: 'player-range',
        paint: {
          'line-color': '#0875c9',
          'line-width': 2.5,
          'line-opacity': 0.9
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
          const animationDuration = prefersReducedMotion ? 4200 : 3000
          const expansionDuration = prefersReducedMotion ? 3200 : 2200
          const pulseDuration = prefersReducedMotion ? 0 : 350
          const fadeDuration = animationDuration - expansionDuration - pulseDuration
          const elapsed = (timestamp - rangeAnimationStartedAt) % animationDuration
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
            | GeoJSONSource
            | undefined

          rangeSource?.setData(
            createRadiusPolygon(
              currentPosition,
              Math.max(0.1, SPAWN_RADIUS_METERS * expansionProgress)
            )
          )
          map.setPaintProperty(
            'player-range-glow',
            'line-width',
            12 + pulseIntensity * 3
          )
          map.setPaintProperty(
            'player-range-glow',
            'line-opacity',
            (0.18 + pulseIntensity * 0.12) * rangeOpacity
          )
          map.setPaintProperty(
            'player-range-base',
            'line-opacity',
            0.88 * rangeOpacity
          )
          map.setPaintProperty(
            'player-range-outline',
            'line-width',
            2.5 + pulseIntensity * 1.5
          )
          map.setPaintProperty(
            'player-range-outline',
            'line-opacity',
            (0.9 + pulseIntensity * 0.1) * rangeOpacity
          )
          map.setPaintProperty(
            'player-range-fill',
            'fill-opacity',
            0.045 * rangeOpacity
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

      map.addLayer({
        id: 'spawn-token-glow',
        type: 'circle',
        source: 'spawn-tokens',
        paint: {
          'circle-radius': 12,
          'circle-color': '#0875c9',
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
          'circle-color': '#081a35',
          'circle-stroke-color': '#0875c9',
          'circle-stroke-width': 1.5
        }
      })

      map.addLayer({
        id: 'spawn-token-fallback-body',
        type: 'circle',
        source: 'spawn-tokens',
        paint: {
          'circle-radius': 7,
          'circle-color': '#ffe34a',
          'circle-stroke-color': '#081a35',
          'circle-stroke-width': 1
        }
      })

      map.addLayer({
        id: 'spawn-token-fallback-core',
        type: 'circle',
        source: 'spawn-tokens',
        paint: {
          'circle-radius': 4,
          'circle-color': '#f05424'
        }
      })

      map.addLayer({
        id: 'player-position-glow',
        type: 'circle',
        source: 'player-position',
        paint: {
          'circle-radius': 18,
          'circle-color': '#0875c9',
          'circle-opacity': 0.22,
          'circle-blur': 0.7
        }
      })

      map.addLayer({
        id: 'player-position-outline',
        type: 'circle',
        source: 'player-position',
        paint: {
          'circle-radius': 11,
          'circle-color': '#081a35',
          'circle-stroke-color': '#0875c9',
          'circle-stroke-width': 2.5
        }
      })

      map.addLayer({
        id: 'player-position-body',
        type: 'circle',
        source: 'player-position',
        paint: {
          'circle-radius': 8,
          'circle-color': '#ffe34a',
          'circle-stroke-color': '#081a35',
          'circle-stroke-width': 1.5
        }
      })

      map.addLayer({
        id: 'player-position-core',
        type: 'circle',
        source: 'player-position',
        paint: {
          'circle-radius': 4.5,
          'circle-color': '#f05424'
        }
      })

      map.on('mousemove', (event) => {
        const currentPosition = positionRef.current
        const pointerCoordinates = {
          latitude: event.lngLat.lat,
          longitude: event.lngLat.lng
        }
        const isInsideSpawnRadius =
          currentPosition !== null &&
          getDistanceInMeters(currentPosition, pointerCoordinates) <= SPAWN_RADIUS_METERS

        const markerHit = isInsideSpawnRadius
          ? getMarkerHit(
              map,
              [event.point.x, event.point.y],
              currentPosition,
              tokensRef.current
            )
          : null

        map.getCanvas().style.cursor = markerHit ? 'pointer' : ''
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
          const currentPosition = positionRef.current
          const feature = event.features?.find(
            (item) => item.geometry.type === 'Point'
          )

          if (!currentPosition || !feature || feature.geometry.type !== 'Point') {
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
      resizeObserver?.disconnect()
      map.remove()
      mapRef.current = null
      setMapReady(false)
    }
  }, [hasInitialPosition])

  return { mapContainerRef, mapRef, mapReady }
}
