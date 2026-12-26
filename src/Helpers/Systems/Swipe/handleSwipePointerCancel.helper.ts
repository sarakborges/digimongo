import { resetSwipeGesture } from './resetSwipeGesture.helper'
import type { SwipeGestureContext } from './useSwipeGesture.type'

export function handleSwipePointerCancel<Target>(
  context: SwipeGestureContext<Target>
) {
  context.dragStartRef.current = null
  resetSwipeGesture(context.setSwipeState)
}
