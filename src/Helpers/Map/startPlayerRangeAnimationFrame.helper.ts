import type { PlayerRangeAnimationState } from './PlayerRangeAnimation.Type'
import { updatePlayerRangeAnimationFrame } from './UpdatePlayerRangeAnimationFrame.Helper'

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
