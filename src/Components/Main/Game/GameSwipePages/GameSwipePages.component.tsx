import '@/Components/Main/Game/GameSwipePages/GameSwipePages.style.css'
import type { GameSwipePagesProps } from '@/Components/Main/Game/GameSwipePages/GameSwipePages.type'

export function GameSwipePages<Item>({
  items,
  activeIndex,
  getKey,
  pageStyle,
  interactionState,
  targetIndex,
  variant = 'tabs',
  onTransitionEnd,
  renderPage
}: GameSwipePagesProps<Item>) {
  const activeItem = items[activeIndex]
  if (activeItem === undefined) return null

  const previousIndex =
    targetIndex !== undefined && targetIndex < activeIndex
      ? targetIndex
      : activeIndex - 1
  const nextIndex =
    targetIndex !== undefined && targetIndex > activeIndex
      ? targetIndex
      : activeIndex + 1
  const previousItem = items[previousIndex]
  const nextItem = items[nextIndex]

  return (
    <div className="game-swipe-pages" data-variant={variant}>
      {previousItem !== undefined && (
        <div
          key={getKey(previousItem)}
          className="game-swipe-page"
          data-variant={variant}
          data-position="previous"
          data-interaction={interactionState}
          style={{
            ...pageStyle,
            left: `${(previousIndex - activeIndex) * 100}%`
          }}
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
        style={{ ...pageStyle, left: '0%' }}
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
          style={{
            ...pageStyle,
            left: `${(nextIndex - activeIndex) * 100}%`
          }}
          aria-hidden="true"
        >
          {renderPage(nextItem, 'next')}
        </div>
      )}
    </div>
  )
}
