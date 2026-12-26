import type { PointerEvent as ReactPointerEvent } from 'react'

import { getSwipeViewport } from './getSwipeViewport.helper'
import type { SwipeGestureContext } from './useSwipeGesture.type'

import { SWIPE_INTERACTIVE_SELECTOR } from '../../../Constants/Swipe.constants'

export function handleSwipePointerDown<Target>(
  event: ReactPointerEvent<HTMLElement>,
  context: SwipeGestureContext<Target>
) {
  context.surfaceRef.current = event.currentTarget
  if (context.swipeState !== null) return
  if (event.pointerType === 'mouse' && event.button !== 0) return
  if (
    event.target instanceof Element &&
    event.target.closest(SWIPE_INTERACTIVE_SELECTOR)
  ) {
    return
  }
  if (context.canStart && !context.canStart(event)) return

  context.dragStartRef.current = {
    x: event.clientX,
    y: event.clientY,
    width: getSwipeViewport(
      event.currentTarget,
      context.getViewport
    ).getBoundingClientRect().width,
    pointerId: event.pointerId
  }
  event.currentTarget.setPointerCapture(event.pointerId)
}
