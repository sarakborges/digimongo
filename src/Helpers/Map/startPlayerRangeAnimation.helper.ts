import type { MutableRefObject } from 'react'

import type { GeoJSONSource, Map as MapLibreMap } from 'maplibre-gl'

import type { Coordinates } from '../../Types'

import { SPAWN_RADIUS_METERS } from '../../Constants/Game.constants'
import { createRadiusPolygon } from '../Geo'

type StartPlayerRangeAnimationOptions = {
  map: MapLibreMap
  initialPosition: Coordinates
  positionRef: MutableRefObject<Coordinates | null>
  isDisposed: () => boolean
  shouldUpdateNearbyPoints: (position: Coordinates) => boolean
  updateNearbyPoints: (position: Coordinates) => Promise<void>
}

export function startPlayerRangeAnimation({
  map,
  initialPosition,
  positionRef,
  isDisposed,
  shouldUpdateNearbyPoints,
  updateNearbyPoints
}: StartPlayerRangeAnimationOptions) {
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches
  let lastFrame = 0
  let animationFrame = 0
  const animationStartedAt = performance.now()

  const animate = (timestamp: number) => {
    if (isDisposed()) {
      return
    }

    if (timestamp - lastFrame >= 33) {
      const animationDuration = prefersReducedMotion ? 2600 : 1800
      const expansionDuration = prefersReducedMotion ? 1800 : 1200
      const pulseDuration = prefersReducedMotion ? 0 : 180
      const fadeDuration =
        animationDuration - expansionDuration - pulseDuration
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
        | GeoJSONSource
        | undefined

      if (shouldUpdateNearbyPoints(currentPosition)) {
        void updateNearbyPoints(currentPosition).catch((error: unknown) => {
          console.error('Could not update nearby POIs.', error)
        })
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

  animationFrame = window.requestAnimationFrame(animate)

  return () => window.cancelAnimationFrame(animationFrame)
}
