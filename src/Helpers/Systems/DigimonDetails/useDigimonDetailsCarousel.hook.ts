import {
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type TransitionEvent as ReactTransitionEvent,
  useRef,
  useState
} from 'react'

import type { SwipeDragStart } from '../../../Types'
import {
  getSwipeDirection,
  getSwipeDragOffset,
  getSwipeSettleOffset,
  isHorizontalSwipe,
  isSwipeTransitionEnd
} from '../Swipe'
import type {
  DigimonDetailsCarouselState,
  UseDigimonDetailsCarouselProps
} from './useDigimonDetailsCarousel.type'

import {
  SWIPE_COMMIT_AXIS_RATIO,
  SWIPE_COMMIT_THRESHOLD,
  SWIPE_DRAG_AXIS_RATIO,
  SWIPE_DRAG_THRESHOLD,
  SWIPE_INTERACTIVE_SELECTOR
} from '../../../Constants/Swipe.constants'

export function useDigimonDetailsCarousel({
  canNavigatePrevious,
  canNavigateNext,
  onNavigate
}: UseDigimonDetailsCarouselProps) {
  const dragStartRef = useRef<SwipeDragStart | null>(null)
  const [carouselState, setCarouselState] =
    useState<DigimonDetailsCarouselState | null>(null)

  const handlePointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    if (carouselState !== null) return
    if (event.pointerType === 'mouse' && event.button !== 0) return
    if (
      event.target instanceof Element &&
      event.target.closest(SWIPE_INTERACTIVE_SELECTOR)
    ) {
      return
    }

    dragStartRef.current = {
      x: event.clientX,
      y: event.clientY,
      width: event.currentTarget.getBoundingClientRect().width,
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
    const canNavigate = direction === 1 ? canNavigateNext : canNavigatePrevious
    setCarouselState({
      offsetX: getSwipeDragOffset(deltaX, canNavigate),
      direction: null,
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
    const canNavigate = direction === 1 ? canNavigateNext : canNavigatePrevious

    if (shouldNavigate && canNavigate) {
      setCarouselState({
        offsetX: getSwipeSettleOffset(direction, start.width),
        direction,
        status: 'settling'
      })
      return
    }

    if (carouselState?.status === 'dragging') {
      setCarouselState({
        ...carouselState,
        offsetX: 0,
        direction: null,
        status: 'settling'
      })
    }
  }

  const handlePointerCancel = () => {
    dragStartRef.current = null
    setCarouselState((current) =>
      current?.status === 'dragging'
        ? { ...current, offsetX: 0, direction: null, status: 'settling' }
        : current
    )
  }

  const handleTransitionEnd = (event: ReactTransitionEvent<HTMLDivElement>) => {
    const completedSwipe = carouselState
    if (
      !completedSwipe ||
      !isSwipeTransitionEnd(event, completedSwipe.status)
    ) {
      return
    }

    if (completedSwipe.direction !== null) {
      onNavigate(completedSwipe.direction)
    }
    setCarouselState(null)
  }

  const pageStyle: CSSProperties = {
    transform: 'translate3d(' + (carouselState?.offsetX ?? 0) + 'px, 0, 0)'
  }
  const interactionState = carouselState?.status

  return {
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handlePointerCancel,
    handleTransitionEnd,
    pageStyle,
    interactionState
  }
}
