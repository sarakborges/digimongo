import {
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type TransitionEvent as ReactTransitionEvent,
  useRef,
  useState
} from 'react'

import type { SwipeDirection, SwipeDragStart } from '../../../Types'
import {
  SWIPE_COMMIT_AXIS_RATIO,
  SWIPE_COMMIT_THRESHOLD,
  SWIPE_DRAG_AXIS_RATIO,
  SWIPE_DRAG_THRESHOLD,
  SWIPE_INTERACTIVE_SELECTOR
} from '../../../Constants/Swipe.constants'
import { getSwipeDirection } from './getSwipeDirection.helper'
import { getSwipeDragOffset } from './getSwipeDragOffset.helper'
import { getSwipeSettleOffset } from './getSwipeSettleOffset.helper'
import { isHorizontalSwipe } from './isHorizontalSwipe.helper'
import { isSwipeTransitionEnd } from './isSwipeTransitionEnd.helper'
import type {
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
  const [swipeState, setSwipeState] = useState<SwipeGestureState<Target> | null>(
    null
  )
  const resolveViewport = (surface: HTMLElement) =>
    getViewport?.(surface) ?? surface
  const resetSwipe = () => {
    setSwipeState((current) =>
      current?.status === 'dragging'
        ? { ...current, offsetX: 0, target: null, status: 'settling' }
        : current
    )
  }

  const handlePointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    surfaceRef.current = event.currentTarget
    if (swipeState !== null) return
    if (event.pointerType === 'mouse' && event.button !== 0) return
    if (
      event.target instanceof Element &&
      event.target.closest(SWIPE_INTERACTIVE_SELECTOR)
    ) {
      return
    }
    if (canStart && !canStart(event)) return

    dragStartRef.current = {
      x: event.clientX,
      y: event.clientY,
      width: resolveViewport(event.currentTarget).getBoundingClientRect().width,
      pointerId: event.pointerId
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    const start = dragStartRef.current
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
    const target = getNavigationTarget(direction)
    setSwipeState({
      offsetX: getSwipeDragOffset(deltaX, target !== null),
      target: null,
      status: 'dragging'
    })
  }

  const handlePointerUp = (event: ReactPointerEvent<HTMLElement>) => {
    const start = dragStartRef.current
    dragStartRef.current = null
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
    const target = getNavigationTarget(direction)

    if (shouldNavigate && target !== null) {
      setSwipeState({
        offsetX: getSwipeSettleOffset(direction, start.width),
        target,
        status: 'settling'
      })
      return
    }

    if (
      shouldNavigate &&
      target === null &&
      onBoundarySwipe?.(direction)
    ) {
      resetSwipe()
      return
    }

    resetSwipe()
  }

  const handlePointerCancel = () => {
    dragStartRef.current = null
    resetSwipe()
  }

  const handleBoundarySwipe = (direction: SwipeDirection): boolean => {
    if (swipeState !== null) return false

    const target = getNavigationTarget(direction)
    if (target === null) return onBoundarySwipe?.(direction) ?? false

    const surface = surfaceRef.current
    if (!surface) return false

    const width = resolveViewport(surface).getBoundingClientRect().width
    if (width === 0) return false

    setSwipeState({
      offsetX: getSwipeSettleOffset(direction, width),
      target,
      status: 'settling'
    })
    return true
  }

  const handleTransitionEnd = (event: ReactTransitionEvent<HTMLDivElement>) => {
    const completedSwipe = swipeState
    if (
      !completedSwipe ||
      !isSwipeTransitionEnd(event, completedSwipe.status)
    ) {
      return
    }

    if (completedSwipe.target !== null) {
      onNavigate(completedSwipe.target)
    }
    setSwipeState(null)
  }

  const pageStyle: CSSProperties = {
    transform: 'translate3d(' + (swipeState?.offsetX ?? 0) + 'px, 0, 0)'
  }

  return {
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handlePointerCancel,
    handleBoundarySwipe,
    handleTransitionEnd,
    pageStyle,
    interactionState: swipeState?.status
  }
}
