import * as React from 'react'
import { useEffect, useRef } from 'react'

import type { GameTabOption } from '../GameTabs'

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
  const carouselRef = useRef<HTMLDivElement | null>(null)
  const activeIndex = tabs.findIndex((tab) => tab.value === activeTab)

  useEffect(() => {
    const carousel = carouselRef.current
    if (!carousel || activeIndex < 0) return

    carousel.scrollTo({
      left: activeIndex * carousel.clientWidth,
      behavior: 'smooth'
    })
  }, [activeIndex])

  const handleScroll = (event: React.UIEvent<HTMLDivElement>) => {
    const carousel = event.currentTarget
    if (carousel.clientWidth === 0) return

    const nextIndex = Math.round(carousel.scrollLeft / carousel.clientWidth)
    const nextTab = tabs[nextIndex]?.value

    if (nextTab !== undefined && nextTab !== activeTab) {
      onChange(nextTab)
    }
  }

  return (
    <div
      ref={carouselRef}
      className={['game-tabs-carousel', className].filter(Boolean).join(' ')}
      aria-label={ariaLabel}
      onScroll={handleScroll}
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
            <div
              className={[
                'game-tabs-carousel-panel',
                pageClassName
              ]
                .filter(Boolean)
                .join(' ')}
            >
              {content[tab.value]}
            </div>
          </section>
        )
      })}
    </div>
  )
}
