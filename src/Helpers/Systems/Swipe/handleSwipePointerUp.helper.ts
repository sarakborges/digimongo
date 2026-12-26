import type { PointerEvent as ReactPointerEvent } from 'react'

import { getSwipeDirection } from './getSwipeDirection.helper'
import { getSwipeSettleOffset } from './getSwipeSettleOffset.helper'
import { isHorizontalSwipe } from './isHorizontalSwipe.helper'
import { resetSwipeGesture } from './resetSwipeGesture.helper'
import type { SwipeGestureContext } from './useSwipeGesture.type'

import {
  SWIPE_COMMIT_AXIS_RATIO,
  SWIPE_COMMIT_THRESHOLD
} from '../../../Constants/Swipe.constants'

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
