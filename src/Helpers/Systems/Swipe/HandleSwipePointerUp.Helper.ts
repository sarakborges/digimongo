import type { PointerEvent as ReactPointerEvent } from 'react'

import { getSwipeDirection } from './GetSwipeDirection.Helper'
import { getSwipeSettleOffset } from './GetSwipeSettleOffset.Helper'
import { isHorizontalSwipe } from './IsHorizontalSwipe.Helper'
import { resetSwipeGesture } from './ResetSwipeGesture.Helper'
import type { SwipeGestureContext } from './UseSwipeGesture.Type'

import {
  SWIPE_COMMIT_AXIS_RATIO,
  SWIPE_COMMIT_THRESHOLD
} from '@/Constants/Swipe.Constants'

export function handleSwipePointerUp<Target>(
  event: ReactPointerEvent<HTMLElement>,
  context: SwipeGestureContext<Target>
) {
  const start = context.dragStartRef.current
  context.dragStartRef.current = null
  if (!start || start.pointerId !== event.pointerId) return

  const deltaX = event.clientX - start.x
  const deltaY = event.clientY - start.y
  const shouldNavigate = isHorizontalSwipe(
    deltaX,
    deltaY,
    SWIPE_COMMIT_THRESHOLD,
    SWIPE_COMMIT_AXIS_RATIO
  )
  const direction = getSwipeDirection(deltaX)
  const target = context.getNavigationTarget(direction)

  if (shouldNavigate && target !== null) {
    context.setSwipeState({
      offsetX: getSwipeSettleOffset(direction, start.width),
      target,
      status: 'settling'
    })
    return
  }

  if (
    shouldNavigate &&
    target === null &&
    context.onBoundarySwipe?.(direction)
  ) {
    resetSwipeGesture(context.setSwipeState)
    return
  }

  resetSwipeGesture(context.setSwipeState)
}
