import type { PlayerRangeAnimationState } from './PlayerRangeAnimation.type'
import { updatePlayerRangeAnimationFrame } from './updatePlayerRangeAnimationFrame.helper'

export function startPlayerRangeAnimationFrame(
  state: PlayerRangeAnimationState
) {
  if (
    state.animationFrame !== null ||
    state.isDisposed() ||
    !state.mapContainer.classList.contains('game-map-visible')
  ) {
    return
  }

  state.animationFrame = window.requestAnimationFrame((timestamp) =>
    updatePlayerRangeAnimationFrame(state, timestamp)
  )
}
