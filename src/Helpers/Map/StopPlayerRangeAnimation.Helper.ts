import type { PlayerRangeAnimationState } from './PlayerRangeAnimation.Type'

export function stopPlayerRangeAnimation(state: PlayerRangeAnimationState) {
  state.visibilityObserver?.disconnect()

  if (state.animationFrame !== null) {
    window.cancelAnimationFrame(state.animationFrame)
    state.animationFrame = null
  }
}
