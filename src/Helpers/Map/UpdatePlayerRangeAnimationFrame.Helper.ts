import { PLAYER_RANGE_ANIMATION_FRAME_INTERVAL_MS } from './PlayerRangeAnimation.Constants'
import type { PlayerRangeAnimationState } from './PlayerRangeAnimation.Type'
import { updatePlayerRangeNearbyPoints } from './UpdatePlayerRangeNearbyPoints.Helper'
import type { GeoJSONSource } from 'maplibre-gl'

import { SPAWN_RADIUS_METERS } from '@/Constants/Game.Constants'

import { createRadiusPolygon } from '@/Helpers/Geo/Index'

export function updatePlayerRangeAnimationFrame(
  state: PlayerRangeAnimationState,
  timestamp: number
) {
  if (state.isDisposed()) {
    state.animationFrame = null
    return
  }

  if (state.mapContainer.dataset.visible !== 'true') {
    state.animationFrame = null
    return
  }

  if (timestamp - state.lastFrame >= PLAYER_RANGE_ANIMATION_FRAME_INTERVAL_MS) {
    const animationDuration = state.prefersReducedMotion ? 2600 : 1800
    const expansionDuration = state.prefersReducedMotion ? 1800 : 1200
    const pulseDuration = state.prefersReducedMotion ? 0 : 180
    const fadeDuration = animationDuration - expansionDuration - pulseDuration
    const elapsed = (timestamp - state.animationStartedAt) % animationDuration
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
    const currentPosition = state.positionRef.current ?? state.initialPosition
    const rangeSource = state.map.getSource('player-range') as
      GeoJSONSource | undefined

    updatePlayerRangeNearbyPoints(state, currentPosition)

    rangeSource?.setData(
      createRadiusPolygon(
        currentPosition,
        Math.max(0.1, SPAWN_RADIUS_METERS * expansionProgress)
      )
    )
    state.map.setPaintProperty(
      'player-range-fill',
      'fill-opacity',
      (0.24 + pulseIntensity * 0.08) * rangeOpacity
    )

    state.lastFrame = timestamp
  }

  state.animationFrame = window.requestAnimationFrame((nextTimestamp) =>
    updatePlayerRangeAnimationFrame(state, nextTimestamp)
  )
}
