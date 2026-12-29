import type {
  CSSProperties,
  PointerEvent as ReactPointerEvent,
  TransitionEvent as ReactTransitionEvent
} from 'react'
import { useRef, useState } from 'react'

import type { SwipeDirection, SwipeDragStart } from '../../../Types'
import { getSwipeSettleOffset } from './getSwipeSettleOffset.helper'
import { getSwipeViewport } from './getSwipeViewport.helper'
import { handleSwipeBoundary } from './handleSwipeBoundary.helper'
import { handleSwipePointerCancel } from './handleSwipePointerCancel.helper'
import { handleSwipePointerDown } from './handleSwipePointerDown.helper'
import { handleSwipePointerMove } from './handleSwipePointerMove.helper'
import { handleSwipePointerUp } from './handleSwipePointerUp.helper'
import { handleSwipeTransitionEnd } from './handleSwipeTransitionEnd.helper'
import type {
  SwipeGestureContext,
  SwipeGestureState,
  UseSwipeGestureProps
} from './useSwipeGesture.type'

export function useSwipeGesture<Target>({
  getNavigationTarget,
  onNavigate,
  getViewport,
  canStart,
  onBoundarySwipe
}: UseSwipeGestureProps<Target>) {
  const dragStartRef = useRef<SwipeDragStart | null>(null)
  const surfaceRef = useRef<HTMLElement | null>(null)
  const [swipeState, setSwipeState] =
    useState<SwipeGestureState<Target> | null>(null)
  const context: SwipeGestureContext<Target> = {
    dragStartRef,
    surfaceRef,
    swipeState,
    setSwipeState,
    getNavigationTarget,
    onNavigate,
    getViewport,
    canStart,
    onBoundarySwipe
  }
  const isDragging = swipeState?.status === 'dragging'
  const isSettling = swipeState?.status === 'settling'
  const pageStyle: CSSProperties = {
    transform: 'translate3d(' + (swipeState?.offsetX ?? 0) + 'px, 0, 0)',
    transition: isDragging
      ? 'none'
      : isSettling
        ? 'transform var(--game-swipe-transition-duration) cubic-bezier(0.22, 0.61, 0.36, 1)'
        : undefined,
    userSelect: swipeState ? 'none' : undefined,
    willChange: isDragging ? 'transform' : undefined
  }

  return {
    navigateTo: (target: Target, direction: SwipeDirection, steps = 1) => {
      if (swipeState !== null) return

      const surface = surfaceRef.current
      const viewport = surface ? getSwipeViewport(surface, getViewport) : null
      const width = viewport?.getBoundingClientRect().width ?? 360

      setSwipeState({
        offsetX: getSwipeSettleOffset(direction, width * steps),
        target,
        status: 'settling'
      })
    },
    navigationTarget: swipeState?.target ?? null,
    handlePointerDown: (event: ReactPointerEvent<HTMLElement>) =>
      handleSwipePointerDown(event, context),
    handlePointerMove: (event: ReactPointerEvent<HTMLElement>) =>
      handleSwipePointerMove(event, context),
    handlePointerUp: (event: ReactPointerEvent<HTMLElement>) =>
      handleSwipePointerUp(event, context),
    handlePointerCancel: () => handleSwipePointerCancel(context),
    handleBoundarySwipe: (direction: SwipeDirection) =>
      handleSwipeBoundary(direction, context),
    handleTransitionEnd: (event: ReactTransitionEvent<HTMLDivElement>) =>
      handleSwipeTransitionEnd(event, context),
    pageStyle,
    interactionState: swipeState?.status
  }
}
