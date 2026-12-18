import {
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type TransitionEvent as ReactTransitionEvent,
  useRef,
  useState
} from 'react'

type GameTabsSwipeDirection = -1 | 1

type GameTabsSwipeState<T extends string> = {
  offsetX: number
  direction: GameTabsSwipeDirection | null
  targetTab: T | null
  status: 'dragging' | 'settling'
}

type GameTabsDragStart = {
  x: number
  y: number
  width: number
  pointerId: number
}

type UseGameTabsSwipeProps<T extends string> = {
  activeTab: T
  tabValues: readonly T[]
  onNavigate: (tab: T) => void
  onBoundarySwipe?: (direction: GameTabsSwipeDirection) => boolean
}

export function useGameTabsSwipe<T extends string>({
  activeTab,
  tabValues,
  onNavigate,
  onBoundarySwipe
}: UseGameTabsSwipeProps<T>) {
  const dragStartRef = useRef<GameTabsDragStart | null>(null)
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
      (event.target.closest(
        'button, a, input, textarea, select, [role="button"], [role="dialog"], .modal'
      ) ||
        event.target.closest('[data-game-tabs-swipe]') !== event.currentTarget)
    )
      return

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

  const handleBoundarySwipe = (direction: GameTabsSwipeDirection): boolean => {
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
      offsetX: direction === 1 ? -width : width,
      direction,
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
    if (Math.abs(deltaX) < 10 || Math.abs(deltaX) < Math.abs(deltaY) * 1.15) {
      return
    }

    const direction: GameTabsSwipeDirection = deltaX < 0 ? 1 : -1
    const activeIndex = tabValues.indexOf(activeTab)
    const canNavigate = tabValues[activeIndex + direction] !== undefined

    setSwipeState({
      offsetX: canNavigate ? deltaX : deltaX * 0.15,
      direction: null,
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
    const isHorizontalSwipe =
      Math.abs(deltaX) >= 70 && Math.abs(deltaX) >= Math.abs(deltaY) * 1.25
    const direction: GameTabsSwipeDirection = deltaX < 0 ? 1 : -1
    const activeIndex = tabValues.indexOf(activeTab)
    const targetTab = tabValues[activeIndex + direction]

    if (isHorizontalSwipe && targetTab !== undefined) {
      setSwipeState({
        offsetX: direction === 1 ? -start.width : start.width,
        direction,
        targetTab,
        status: 'settling'
      })
      return
    }

    if (
      isHorizontalSwipe &&
      targetTab === undefined &&
      onBoundarySwipe?.(direction)
    ) {
      if (swipeState?.status === 'dragging') {
        setSwipeState({
          ...swipeState,
          offsetX: 0,
          direction: null,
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
        direction: null,
        targetTab: null,
        status: 'settling'
      })
    }
  }

  const handlePointerCancel = () => {
    dragStartRef.current = null
    setSwipeState((current) =>
      current?.status === 'dragging'
        ? {
            ...current,
            offsetX: 0,
            direction: null,
            targetTab: null,
            status: 'settling'
          }
        : current
    )
  }

  const handleTransitionEnd = (event: ReactTransitionEvent<HTMLDivElement>) => {
    if (
      event.target !== event.currentTarget ||
      event.propertyName !== 'transform' ||
      swipeState?.status !== 'settling'
    )
      return

    if (swipeState.targetTab !== null) {
      onNavigate(swipeState.targetTab)
    }
    setSwipeState(null)
  }

  const pageStyle: CSSProperties = {
    transform: 'translate3d(' + (swipeState?.offsetX ?? 0) + 'px, 0, 0)'
  }
  const interactionClass =
    swipeState?.status === 'dragging'
      ? 'game-tabs-swipe-page-dragging'
      : swipeState?.status === 'settling'
        ? 'game-tabs-swipe-page-settling'
        : ''

  return {
    handlePointerDown,
    handleBoundarySwipe,
    handlePointerMove,
    handlePointerUp,
    handlePointerCancel,
    handleTransitionEnd,
    pageStyle,
    interactionClass
  }
}
