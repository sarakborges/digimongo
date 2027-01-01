import type { PointerEvent as ReactPointerEvent } from 'react'

import { getSwipeDirection } from './GetSwipeDirection.Helper'
import { getSwipeDragOffset } from './GetSwipeDragOffset.Helper'
import { isHorizontalSwipe } from './IsHorizontalSwipe.Helper'
import type { SwipeGestureContext } from './UseSwipeGesture.Type'

import {
  SWIPE_DRAG_AXIS_RATIO,
  SWIPE_DRAG_THRESHOLD
} from '@/Constants/Swipe.Constants'

export function handleSwipePointerMove<Target>(
  event: ReactPointerEvent<HTMLElement>,
  context: SwipeGestureContext<Target>
) {
  const start = context.dragStartRef.current
  if (!start || start.pointerId !== event.pointerId) return

  const deltaX = event.clientX - start.x
  const deltaY = event.clientY - start.y

  if (
    !isHorizontalSwipe(
      deltaX,
      deltaY,
      SWIPE_DRAG_THRESHOLD,
      SWIPE_DRAG_AXIS_RATIO
    )
  ) {
    return
  }

  const direction = getSwipeDirection(deltaX)
  const target = context.getNavigationTarget(direction)

  context.setSwipeState({
    offsetX: getSwipeDragOffset(deltaX, target !== null),
    target: null,
    status: 'dragging'
  })
}
