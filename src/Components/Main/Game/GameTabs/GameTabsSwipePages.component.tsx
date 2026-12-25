import type { GameTabsSwipePagesProps } from './GameTabsSwipePages.type'

import './GameTabsSwipePages.style.css'

export function GameTabsSwipePages<T extends string>({
  activeTab,
  tabValues,
  pageStyle,
  interactionState,
  onTransitionEnd,
  renderTab
}: GameTabsSwipePagesProps<T>) {
  const activeIndex = tabValues.indexOf(activeTab)
  const previousTab = tabValues[activeIndex - 1]
  const nextTab = tabValues[activeIndex + 1]

  return (
    <div className="game-tabs-swipe-pages">
      {previousTab !== undefined && (
        <div
          key={previousTab}
          className="game-tabs-swipe-page"
          data-position="previous"
          data-interaction={interactionState}
          style={pageStyle}
          aria-hidden="true"
        >
          {renderTab(previousTab)}
        </div>
      )}
      <div
        key={activeTab}
        className="game-tabs-swipe-page"
        data-position="current"
        data-interaction={interactionState}
        style={pageStyle}
        onTransitionEnd={onTransitionEnd}
      >
        {renderTab(activeTab)}
      </div>
      {nextTab !== undefined && (
        <div
          key={nextTab}
          className="game-tabs-swipe-page"
          data-position="next"
          data-interaction={interactionState}
          style={pageStyle}
          aria-hidden="true"
        >
          {renderTab(nextTab)}
        </div>
      )}
    </div>
  )
}
