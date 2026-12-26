import type { SwipeDirection } from '../../../Types'
import { getSwipeSettleOffset } from './getSwipeSettleOffset.helper'
import { getSwipeViewport } from './getSwipeViewport.helper'
import type { SwipeGestureContext } from './useSwipeGesture.type'

export function handleSwipeBoundary<Target>(
  direction: SwipeDirection,
  context: SwipeGestureContext<Target>
): boolean {
  if (context.swipeState !== null) return false

  const target = context.getNavigationTarget(direction)
  if (target === null) return context.onBoundarySwipe?.(direction) ?? false

  const surface = context.surfaceRef.current
  if (!surface) return false

  const width = getSwipeViewport(
    surface,
    context.getViewport
  ).getBoundingClientRect().width
  if (width === 0) return false

  context.setSwipeState({
    offsetX: getSwipeSettleOffset(direction, width),
    target,
    status: 'settling'
  })
  return true
}
