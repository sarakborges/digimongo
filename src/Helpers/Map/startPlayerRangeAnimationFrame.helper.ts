import type { PlayerRangeAnimationState } from './PlayerRangeAnimation.type'
import { updatePlayerRangeAnimationFrame } from './updatePlayerRangeAnimationFrame.helper'

export function startPlayerRangeAnimationFrame(
  state: PlayerRangeAnimationState
) {
  if (
    state.animationFrame !== null ||
    state.isDisposed() ||
    state.mapContainer.dataset.visible !== 'true'
  ) {
    return
  }

  state.animationFrame = window.requestAnimationFrame((timestamp) =>
    updatePlayerRangeAnimationFrame(state, timestamp)
  )
}
