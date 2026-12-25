import type { SwipeDirection } from '../../../Types'

export function getSwipeDirection(deltaX: number): SwipeDirection {
  return deltaX < 0 ? 1 : -1
}
