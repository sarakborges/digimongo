import {
  type PlayerRangeAnimationState,
  type StartPlayerRangeAnimationOptions
} from './PlayerRangeAnimation.Type'
import { startPlayerRangeAnimationFrame } from './StartPlayerRangeAnimationFrame.Helper'
import { stopPlayerRangeAnimation } from './StopPlayerRangeAnimation.Helper'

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
  const state: PlayerRangeAnimationState = {
    map,
    initialPosition,
    positionRef,
    isDisposed,
    canInteractWithWorld,
    isDungeonMapReady,
    shouldUpdateNearbyPoints,
    updateNearbyPoints,
    mapContainer: map.getContainer(),
    prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)')
      .matches,
    lastFrame: 0,
    animationFrame: null,
    nearbyPointsUpdatePending: false,
    animationStartedAt: performance.now(),
    visibilityObserver: null
  }

  state.visibilityObserver = new MutationObserver(() =>
    startPlayerRangeAnimationFrame(state)
  )
  state.visibilityObserver.observe(state.mapContainer, {
    attributes: true,
    attributeFilter: ['data-visible']
  })
  startPlayerRangeAnimationFrame(state)

  return () => stopPlayerRangeAnimation(state)
}
