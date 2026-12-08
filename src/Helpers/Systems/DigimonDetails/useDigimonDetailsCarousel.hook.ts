import {
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type TransitionEvent as ReactTransitionEvent,
  useRef,
  useState
} from 'react'

import type {
  DigimonDetailsScreenCarouselState,
  DigimonDetailsScreenDragStart,
  DigimonDetailsScreenSwipeDirection
} from '../../../Types'

type UseDigimonDetailsCarouselProps = {
  canNavigatePrevious: boolean
  canNavigateNext: boolean
  onNavigate: (direction: DigimonDetailsScreenSwipeDirection) => void
}

export function useDigimonDetailsCarousel({
  canNavigatePrevious,
  canNavigateNext,
  onNavigate
}: UseDigimonDetailsCarouselProps) {
  const dragStartRef = useRef<DigimonDetailsScreenDragStart | null>(null)
  const [carouselState, setCarouselState] =
    useState<DigimonDetailsScreenCarouselState | null>(null)

  const handlePointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    if (carouselState !== null) return
    if (event.pointerType === 'mouse' && event.button !== 0) return
    if (
      event.target instanceof Element &&
      event.target.closest(
        'button, a, input, textarea, select, [role="button"], [role="dialog"], .modal'
      )
    )
      return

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
    if (Math.abs(deltaX) < 10 || Math.abs(deltaX) < Math.abs(deltaY) * 1.15) {
      return
    }

    const direction: DigimonDetailsScreenSwipeDirection = deltaX < 0 ? 1 : -1
    const canNavigate = direction === 1 ? canNavigateNext : canNavigatePrevious
    setCarouselState({
      offsetX: canNavigate ? deltaX : deltaX * 0.15,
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
    const isHorizontalSwipe =
      Math.abs(deltaX) >= 70 && Math.abs(deltaX) >= Math.abs(deltaY) * 1.25
    const direction: DigimonDetailsScreenSwipeDirection = deltaX < 0 ? 1 : -1
    const canNavigate = direction === 1 ? canNavigateNext : canNavigatePrevious

    if (isHorizontalSwipe && canNavigate) {
      setCarouselState({
        offsetX: direction === 1 ? -start.width : start.width,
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
    if (
      event.target !== event.currentTarget ||
      event.propertyName !== 'transform' ||
      carouselState?.status !== 'settling'
    )
      return

    if (carouselState.direction !== null) {
      onNavigate(carouselState.direction)
    }
    setCarouselState(null)
  }

  const pageStyle: CSSProperties = {
    transform: 'translate3d(' + (carouselState?.offsetX ?? 0) + 'px, 0, 0)'
  }
  const interactionClass =
    carouselState?.status === 'dragging'
      ? 'digimon-details-screen-page-dragging'
      : carouselState?.status === 'settling'
        ? 'digimon-details-screen-page-settling'
        : ''

  return {
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handlePointerCancel,
    handleTransitionEnd,
    pageStyle,
    interactionClass
  }
}
