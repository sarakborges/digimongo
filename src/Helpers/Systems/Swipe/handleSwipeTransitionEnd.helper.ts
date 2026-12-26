import type { TransitionEvent } from 'react'

import { isSwipeTransitionEnd } from './isSwipeTransitionEnd.helper'
import type { SwipeGestureContext } from './useSwipeGesture.type'

export function handleSwipeTransitionEnd<Target>(
  event: TransitionEvent<HTMLDivElement>,
  context: SwipeGestureContext<Target>
) {
  const completedSwipe = context.swipeState

  if (
    !completedSwipe ||
    !isSwipeTransitionEnd(event, completedSwipe.status)
  ) {
    return
  }

  if (completedSwipe.target !== null) {
    context.onNavigate(completedSwipe.target)
  }
  context.setSwipeState(null)
}
