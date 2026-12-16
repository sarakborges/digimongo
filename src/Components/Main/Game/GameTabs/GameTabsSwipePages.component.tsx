import type {
  CSSProperties,
  ReactNode,
  TransitionEventHandler
} from 'react'

import './GameTabsSwipePages.style.css'

type GameTabsSwipePagesProps<T extends string> = {
  activeTab: T
  tabValues: readonly T[]
  pageStyle: CSSProperties
  interactionClass: string
  onTransitionEnd: TransitionEventHandler<HTMLDivElement>
  renderTab: (tab: T) => ReactNode
  className?: string
}

export function GameTabsSwipePages<T extends string>({
  activeTab,
  tabValues,
  pageStyle,
  interactionClass,
  onTransitionEnd,
  renderTab,
  className
}: GameTabsSwipePagesProps<T>) {
  const activeIndex = tabValues.indexOf(activeTab)
  const previousTab = tabValues[activeIndex - 1]
  const nextTab = tabValues[activeIndex + 1]
  const pageClasses = (position: 'previous' | 'current' | 'next') =>
    [
      'game-tabs-swipe-page',
      'game-tabs-swipe-page-' + position,
      interactionClass
    ]
      .filter(Boolean)
      .join(' ')

  return (
    <div
      className={['game-tabs-swipe-pages', className].filter(Boolean).join(' ')}
    >
      {previousTab !== undefined && (
        <div
          key={previousTab}
          className={pageClasses('previous')}
          style={pageStyle}
          aria-hidden="true"
        >
          {renderTab(previousTab)}
        </div>
      )}
      <div
        key={activeTab}
        className={pageClasses('current')}
        style={pageStyle}
        onTransitionEnd={onTransitionEnd}
      >
        {renderTab(activeTab)}
      </div>
      {nextTab !== undefined && (
        <div
          key={nextTab}
          className={pageClasses('next')}
          style={pageStyle}
          aria-hidden="true"
        >
          {renderTab(nextTab)}
        </div>
      )}
    </div>
  )
}
