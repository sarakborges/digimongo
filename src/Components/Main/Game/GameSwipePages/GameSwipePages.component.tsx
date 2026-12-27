import type { GameSwipePagesProps } from '@/Components/Main/Game/GameSwipePages/GameSwipePages.type'

import '@/Components/Main/Game/GameSwipePages/GameSwipePages.style.css'

export function GameSwipePages<Item>({
  items,
  activeIndex,
  getKey,
  pageStyle,
  interactionState,
  variant = 'tabs',
  onTransitionEnd,
  renderPage
}: GameSwipePagesProps<Item>) {
  const activeItem = items[activeIndex]
  if (activeItem === undefined) return null

  const previousItem = items[activeIndex - 1]
  const nextItem = items[activeIndex + 1]

  return (
    <div className="game-swipe-pages" data-variant={variant}>
      {previousItem !== undefined && (
        <div
          key={getKey(previousItem)}
          className="game-swipe-page"
          data-variant={variant}
          data-position="previous"
          data-interaction={interactionState}
          style={pageStyle}
          aria-hidden="true"
        >
          {renderPage(previousItem, 'previous')}
        </div>
      )}
      <div
        key={getKey(activeItem)}
        className="game-swipe-page"
        data-variant={variant}
        data-position="current"
        data-interaction={interactionState}
        style={pageStyle}
        onTransitionEnd={onTransitionEnd}
      >
        {renderPage(activeItem, 'current')}
      </div>
      {nextItem !== undefined && (
        <div
          key={getKey(nextItem)}
          className="game-swipe-page"
          data-variant={variant}
          data-position="next"
          data-interaction={interactionState}
          style={pageStyle}
          aria-hidden="true"
        >
          {renderPage(nextItem, 'next')}
        </div>
      )}
    </div>
  )
}
