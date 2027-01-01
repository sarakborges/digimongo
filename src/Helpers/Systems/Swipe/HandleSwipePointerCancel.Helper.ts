import { resetSwipeGesture } from './ResetSwipeGesture.Helper'
import type { SwipeGestureContext } from './UseSwipeGesture.Type'

export function handleSwipePointerCancel<Target>(
  context: SwipeGestureContext<Target>
) {
  context.dragStartRef.current = null
  resetSwipeGesture(context.setSwipeState)
}
