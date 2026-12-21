import type { MutableRefObject } from 'react'

import type { Coordinates } from '../../Types'
import { createRadiusPolygon } from '../Geo'
import type { GeoJSONSource, Map as MapLibreMap } from 'maplibre-gl'

import { SPAWN_RADIUS_METERS } from '../../Constants/Game.constants'

type StartPlayerRangeAnimationOptions = {
  map: MapLibreMap
  initialPosition: Coordinates
  positionRef: MutableRefObject<Coordinates | null>
  isDisposed: () => boolean
  canInteractWithWorld: () => boolean
  isDungeonMapReady: () => boolean
  shouldUpdateNearbyPoints: (position: Coordinates) => boolean
  updateNearbyPoints: (position: Coordinates) => Promise<void>
}

const WORLD_MARKER_LAYER_IDS = [
  'poi-glow',
  'poi-shadow',
  'poi-marker',
  'dungeon-glow',
  'dungeon-shadow',
  'dungeon-marker',
  'spawn-token-glow',
  'spawn-token-art'
]
const PLAYER_RANGE_ANIMATION_FRAME_INTERVAL_MS = 66

export function startPlayerRangeAnimation({
  map,
  initialPosition,
  positionRef,
  isDisposed,
  canInteractWithWorld,
  isDungeonMapReady,
  shouldUpdateNearbyPoints,
  updateNearbyPoints
}: StartPlayerRangeAnimationOptions) {
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches
  let lastFrame = 0
  let animationFrame: number | null = null
  let nearbyPointsUpdatePending = false
  const mapContainer = map.getContainer()
  const animationStartedAt = performance.now()

  const setWorldMarkerVisibility = (visible: boolean) => {
    WORLD_MARKER_LAYER_IDS.forEach((layerId) => {
      const shouldShow =
        visible && (!layerId.startsWith('dungeon-') || isDungeonMapReady())
      const visibility = shouldShow ? 'visible' : 'none'

      if (
        map.getLayer(layerId) &&
        map.getLayoutProperty(layerId, 'visibility') !== visibility
      ) {
        map.setLayoutProperty(layerId, 'visibility', visibility)
      }
    })
  }

  const animate = (timestamp: number) => {
    if (isDisposed()) {
      animationFrame = null
      return
    }

    if (!mapContainer.classList.contains('game-map-visible')) {
      animationFrame = null
      return
    }

    if (timestamp - lastFrame >= PLAYER_RANGE_ANIMATION_FRAME_INTERVAL_MS) {
      const animationDuration = prefersReducedMotion ? 2600 : 1800
      const expansionDuration = prefersReducedMotion ? 1800 : 1200
      const pulseDuration = prefersReducedMotion ? 0 : 180
      const fadeDuration = animationDuration - expansionDuration - pulseDuration
      const elapsed = (timestamp - animationStartedAt) % animationDuration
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

      if (!canInteractWithWorld()) {
        setWorldMarkerVisibility(false)
      } else if (shouldUpdateNearbyPoints(currentPosition)) {
        nearbyPointsUpdatePending = true
        setWorldMarkerVisibility(false)

        void updateNearbyPoints(currentPosition)
          .then(() => {
            nearbyPointsUpdatePending = false

            if (!isDisposed() && canInteractWithWorld()) {
              setWorldMarkerVisibility(true)
            }
          })
          .catch((error: unknown) => {
            nearbyPointsUpdatePending = false
            console.error('Could not update nearby world markers.', error)
          })
      } else if (!nearbyPointsUpdatePending) {
        setWorldMarkerVisibility(true)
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

      lastFrame = timestamp
    }

    animationFrame = window.requestAnimationFrame(animate)
  }

  const startAnimation = () => {
    if (
      animationFrame === null &&
      !isDisposed() &&
      mapContainer.classList.contains('game-map-visible')
    ) {
      animationFrame = window.requestAnimationFrame(animate)
    }
  }

  const visibilityObserver = new MutationObserver(startAnimation)
  visibilityObserver.observe(mapContainer, {
    attributes: true,
    attributeFilter: ['class']
  })
  startAnimation()

  return () => {
    visibilityObserver.disconnect()
    if (animationFrame !== null) {
      window.cancelAnimationFrame(animationFrame)
      animationFrame = null
    }
  }
}
