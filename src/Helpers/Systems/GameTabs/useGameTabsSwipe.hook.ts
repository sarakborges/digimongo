import {
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type TransitionEvent as ReactTransitionEvent,
  useRef,
  useState
} from 'react'

import type { SwipeDirection, SwipeDragStart } from '../../../Types'
import {
  getSwipeDirection,
  getSwipeDragOffset,
  getSwipeSettleOffset,
  isHorizontalSwipe,
  isSwipeTransitionEnd
} from '../Swipe'
import type {
  GameTabsSwipeState,
  UseGameTabsSwipeProps
} from './useGameTabsSwipe.type'

import {
  SWIPE_COMMIT_AXIS_RATIO,
  SWIPE_COMMIT_THRESHOLD,
  SWIPE_DRAG_AXIS_RATIO,
  SWIPE_DRAG_THRESHOLD,
  SWIPE_INTERACTIVE_SELECTOR
} from '../../../Constants/Swipe.constants'

export function useGameTabsSwipe<T extends string>({
  activeTab,
  tabValues,
  onNavigate,
  onBoundarySwipe
}: UseGameTabsSwipeProps<T>) {
  const dragStartRef = useRef<SwipeDragStart | null>(null)
  const surfaceRef = useRef<HTMLElement | null>(null)
  const [swipeState, setSwipeState] = useState<GameTabsSwipeState<T> | null>(
    null
  )

  const handlePointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    surfaceRef.current = event.currentTarget
    if (swipeState !== null) return
    if (event.pointerType === 'mouse' && event.button !== 0) return
    if (
      event.target instanceof Element &&
      (event.target.closest(SWIPE_INTERACTIVE_SELECTOR) ||
        event.target.closest('[data-game-tabs-swipe]') !== event.currentTarget)
    ) {
      return
    }

    const swipePageContainer = event.currentTarget.querySelector<HTMLElement>(
      '.game-tabs-swipe-pages'
    )
    const swipeViewport = swipePageContainer ?? event.currentTarget

    dragStartRef.current = {
      x: event.clientX,
      y: event.clientY,
      width: swipeViewport.getBoundingClientRect().width,
      pointerId: event.pointerId
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handleBoundarySwipe = (direction: SwipeDirection): boolean => {
    if (swipeState !== null) return false

    const activeIndex = tabValues.indexOf(activeTab)
    const targetTab = tabValues[activeIndex + direction]
    if (targetTab === undefined) return onBoundarySwipe?.(direction) ?? false

    const surface = surfaceRef.current
    if (!surface) return false

    const swipePageContainer = surface.querySelector<HTMLElement>(
      '.game-tabs-swipe-pages'
    )
    const swipeViewport = swipePageContainer ?? surface
    const width = swipeViewport.getBoundingClientRect().width
    if (width === 0) return false

    setSwipeState({
      offsetX: getSwipeSettleOffset(direction, width),
      targetTab,
      status: 'settling'
    })
    return true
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
    const activeIndex = tabValues.indexOf(activeTab)
    const canNavigate = tabValues[activeIndex + direction] !== undefined

    setSwipeState({
      offsetX: getSwipeDragOffset(deltaX, canNavigate),
      targetTab: null,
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
    const activeIndex = tabValues.indexOf(activeTab)
    const targetTab = tabValues[activeIndex + direction]

    if (shouldNavigate && targetTab !== undefined) {
      setSwipeState({
        offsetX: getSwipeSettleOffset(direction, start.width),
        targetTab,
        status: 'settling'
      })
      return
    }

    if (
      shouldNavigate &&
      targetTab === undefined &&
      onBoundarySwipe?.(direction)
    ) {
      if (swipeState?.status === 'dragging') {
        setSwipeState({
          ...swipeState,
          offsetX: 0,
          targetTab: null,
          status: 'settling'
        })
      }
      return
    }

    if (swipeState?.status === 'dragging') {
      setSwipeState({
        ...swipeState,
        offsetX: 0,
        targetTab: null,
        status: 'settling'
      })
    }
  }

  const handlePointerCancel = () => {
    dragStartRef.current = null
    setSwipeState((current) =>
      current?.status === 'dragging'
        ? { ...current, offsetX: 0, targetTab: null, status: 'settling' }
        : current
    )
  }

  const handleTransitionEnd = (event: ReactTransitionEvent<HTMLDivElement>) => {
    const completedSwipe = swipeState
    if (
      !completedSwipe ||
      !isSwipeTransitionEnd(event, completedSwipe.status)
    ) {
      return
    }

    if (completedSwipe.targetTab !== null) {
      onNavigate(completedSwipe.targetTab)
    }
    setSwipeState(null)
  }

  const pageStyle: CSSProperties = {
    transform: 'translate3d(' + (swipeState?.offsetX ?? 0) + 'px, 0, 0)'
  }
  const interactionState = swipeState?.status

  return {
    handlePointerDown,
    handleBoundarySwipe,
    handlePointerMove,
    handlePointerUp,
    handlePointerCancel,
    handleTransitionEnd,
    pageStyle,
    interactionState
  }
}
