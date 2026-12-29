import '@/Components/Main/Game/GameSwipePages/GameSwipePages.style.css'
import { getSwipePageKey } from '@/Components/Main/Game/GameSwipePages/getSwipePageKey.helper'
import type { GameSwipePagesProps } from '@/Components/Main/Game/GameSwipePages/GameSwipePages.type'

export function GameSwipePages<Item>({
  items,
  activeIndex,
  pageStyle,
  onTransitionEnd,
  renderPage
}: GameSwipePagesProps<Item>) {
  if (items[activeIndex] === undefined) return null

  const isSwipeActive = Boolean(pageStyle.transition)

  return (
    <div className="game-swipe-pages">
      {items.map((item, index) => {
        const isCurrent = index === activeIndex
        const position = isCurrent
          ? 'current'
          : index < activeIndex
            ? 'previous'
            : 'next'

        return (
          <div
            key={getSwipePageKey(item, index)}
            className="game-swipe-page"
            data-position={position}
            style={{
              ...pageStyle,
              left: `${(index - activeIndex) * 100}%`,
              visibility:
                isCurrent || isSwipeActive ? 'visible' : undefined
            }}
            aria-hidden={!isCurrent}
            onTransitionEnd={isCurrent ? onTransitionEnd : undefined}
          >
            {renderPage(item, position)}
          </div>
        )
      })}
    </div>
  )
}
