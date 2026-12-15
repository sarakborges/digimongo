import type { CSSProperties, PointerEvent, ReactNode, TransitionEvent } from 'react'
import { useRef, useState } from 'react'

import type { GameTabOption } from '../GameTabs'

type SwipeDirection = -1 | 1

type CarouselState = {
  offsetX: number
  direction: SwipeDirection | null
  status: 'dragging' | 'settling'
}

type DragStart = {
  x: number
  y: number
  width: number
  pointerId: number
}

type GameTabsCarouselProps<T extends string> = {
  activeTab: T
  tabs: GameTabOption<T>[]
  content: Record<T, ReactNode>
  ariaLabel: string
  onChange: (tab: T) => void
  pageClassName?: string
  className?: string
}

export function GameTabsCarousel<T extends string>({
  activeTab,
  tabs,
  content,
  ariaLabel,
  onChange,
  pageClassName = '',
  className = ''
}: GameTabsCarouselProps<T>) {
  const activeIndex = tabs.findIndex((tab) => tab.value === activeTab)
  const previousTab = tabs[activeIndex - 1]?.value
  const nextTab = tabs[activeIndex + 1]?.value
  const dragStartRef = useRef<DragStart | null>(null)
  const [carouselState, setCarouselState] = useState<CarouselState | null>(null)

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (carouselState !== null) return
    if (event.pointerType === 'mouse' && event.button !== 0) return
    if (
      event.target instanceof Element &&
      event.target.closest('.game-tabs-carousel') !== event.currentTarget
    ) {
      return
    }
    if (
      event.target instanceof Element &&
      event.target.closest(
        'button, a, input, textarea, select, [role="button"], [role="dialog"], .modal'
      )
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

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const start = dragStartRef.current
    if (!start || start.pointerId !== event.pointerId) return

    const deltaX = event.clientX - start.x
    const deltaY = event.clientY - start.y
    if (Math.abs(deltaX) < 10 || Math.abs(deltaX) < Math.abs(deltaY) * 1.15) {
      return
    }

    const canNavigate = deltaX < 0 ? nextTab !== undefined : previousTab !== undefined
    setCarouselState({
      offsetX: canNavigate ? deltaX : deltaX * 0.15,
      direction: null,
      status: 'dragging'
    })
  }

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = dragStartRef.current
    dragStartRef.current = null
    if (!start || start.pointerId !== event.pointerId) return

    const deltaX = event.clientX - start.x
    const deltaY = event.clientY - start.y
    const isHorizontalSwipe =
      Math.abs(deltaX) >= 70 && Math.abs(deltaX) >= Math.abs(deltaY) * 1.25
    const direction: SwipeDirection = deltaX < 0 ? 1 : -1
    const canNavigate = direction === 1 ? nextTab !== undefined : previousTab !== undefined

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

  const handleTransitionEnd = (event: TransitionEvent<HTMLDivElement>) => {
    if (
      event.target !== event.currentTarget ||
      event.propertyName !== 'transform' ||
      carouselState?.status !== 'settling'
    ) {
      return
    }

    const nextIndex = activeIndex + (carouselState.direction ?? 0)
    const nextValue = tabs[nextIndex]?.value
    if (nextValue !== undefined) onChange(nextValue)
    setCarouselState(null)
  }

  const pageStyle: CSSProperties = {
    transform: 'translate3d(' + (carouselState?.offsetX ?? 0) + 'px, 0, 0)'
  }
  const interactionClass =
    carouselState?.status === 'dragging'
      ? 'game-tabs-carousel-page-dragging'
      : carouselState?.status === 'settling'
        ? 'game-tabs-carousel-page-settling'
        : ''

  return (
    <div
      className={['game-tabs-carousel', className].filter(Boolean).join(' ')}
      data-tablist-label={ariaLabel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
    >
      {previousTab !== undefined && (
        <div
          className={[
            'game-tabs-carousel-page',
            'game-tabs-carousel-page-previous',
            pageClassName,
            interactionClass
          ]
            .filter(Boolean)
            .join(' ')}
          style={pageStyle}
          aria-hidden="true"
        >
          {content[previousTab]}
        </div>
      )}
      <div
        className={[
          'game-tabs-carousel-page',
          'game-tabs-carousel-page-current',
          pageClassName,
          interactionClass
        ]
          .filter(Boolean)
          .join(' ')}
        style={pageStyle}
        onTransitionEnd={handleTransitionEnd}
        role="tabpanel"
        aria-label={tabs[activeIndex]?.label ?? ariaLabel}
      >
        {content[activeTab]}
      </div>
      {nextTab !== undefined && (
        <div
          className={[
            'game-tabs-carousel-page',
            'game-tabs-carousel-page-next',
            pageClassName,
            interactionClass
          ]
            .filter(Boolean)
            .join(' ')}
          style={pageStyle}
          aria-hidden="true"
        >
          {content[nextTab]}
        </div>
      )}
    </div>
  )
}
