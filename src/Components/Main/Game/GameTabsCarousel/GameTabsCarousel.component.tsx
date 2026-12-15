import * as React from 'react'

import type { GameTabOption } from '../GameTabs'

import './GameTabsCarousel.style.css'

type GameTabsCarouselProps<T extends string> = {
  activeTab: T
  tabs: GameTabOption<T>[]
  content: Record<T, React.ReactNode>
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
  const carouselRef = React.useRef<HTMLDivElement | null>(null)
  const touchStartRef = React.useRef<{ x: number; y: number } | null>(null)
  const programmaticScrollRef = React.useRef(false)
  const scrollSelectedTabRef = React.useRef<T | null>(null)
  const activeIndex = tabs.findIndex((tab) => tab.value === activeTab)
  const carouselClassName = className
    ? 'game-tabs-carousel ' + className
    : 'game-tabs-carousel'
  const panelClassName = pageClassName
    ? 'game-tabs-carousel-panel ' + pageClassName
    : 'game-tabs-carousel-panel'

  React.useEffect(() => {
    if (scrollSelectedTabRef.current === activeTab) {
      scrollSelectedTabRef.current = null
      return
    }

    const carousel = carouselRef.current
    if (!carousel || activeIndex < 0) return

    const targetLeft = activeIndex * carousel.clientWidth
    if (Math.abs(carousel.scrollLeft - targetLeft) < 1) return

    programmaticScrollRef.current = true
    carousel.scrollTo({ left: targetLeft, behavior: 'smooth' })

    const timeout = window.setTimeout(() => {
      programmaticScrollRef.current = false
    }, 500)

    return () => {
      window.clearTimeout(timeout)
      programmaticScrollRef.current = false
    }
  }, [activeIndex, activeTab])

  const handleScroll = (event: React.UIEvent<HTMLDivElement>) => {
    if (programmaticScrollRef.current) return

    const carousel = event.currentTarget
    if (carousel.clientWidth === 0) return

    const nextIndex = Math.round(carousel.scrollLeft / carousel.clientWidth)
    const nextTab = tabs[nextIndex]?.value

    if (
      nextTab !== undefined &&
      nextTab !== activeTab &&
      scrollSelectedTabRef.current !== nextTab
    ) {
      scrollSelectedTabRef.current = nextTab
      onChange(nextTab)
    }
  }

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    if (event.touches.length !== 1) {
      touchStartRef.current = null
      return
    }

    const target = event.target
    if (
      target instanceof HTMLElement &&
      target.closest('input, textarea, select, [contenteditable="true"]')
    ) {
      touchStartRef.current = null
      return
    }

    const touch = event.touches[0]
    touchStartRef.current = { x: touch.clientX, y: touch.clientY }
  }

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current
    const touch = event.changedTouches[0]
    touchStartRef.current = null

    if (!start || !touch || activeIndex < 0) return

    const deltaX = touch.clientX - start.x
    const deltaY = touch.clientY - start.y

    if (
      Math.abs(deltaX) < 48 ||
      Math.abs(deltaX) < Math.abs(deltaY) * 1.2
    ) {
      return
    }

    const nextIndex = activeIndex + (deltaX < 0 ? 1 : -1)
    const nextTab = tabs[nextIndex]?.value

    if (nextTab !== undefined) {
      event.preventDefault()
      onChange(nextTab)
    }
  }

  const handleTouchCancel = () => {
    touchStartRef.current = null
  }

  return (
    <div
      ref={carouselRef}
      className={carouselClassName}
      aria-label={ariaLabel}
      onScroll={handleScroll}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchCancel}
    >
      {tabs.map((tab) => {
        const isActive = tab.value === activeTab

        return (
          <section
            key={tab.value}
            className="game-tabs-carousel-page"
            role="tabpanel"
            aria-label={tab.label}
            aria-hidden={!isActive}
          >
            <div className={panelClassName}>{content[tab.value]}</div>
          </section>
        )
      })}
    </div>
  )
}
