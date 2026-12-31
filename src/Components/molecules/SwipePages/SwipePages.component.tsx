import { getSwipePageKey } from '@/Components/molecules/SwipePages/getSwipePageKey.helper'
import type { SwipePagesProps } from '@/Components/molecules/SwipePages/SwipePages.type'
import '@/Components/molecules/SwipePages/SwipePages.style.css'

export function SwipePages<Item>({
  items,
  activeIndex,
  pageStyle,
  onTransitionEnd,
  renderPage
}: SwipePagesProps<Item>) {
  if (items[activeIndex] === undefined) return null

  const pageIndexes = [
    activeIndex > 0 ? activeIndex - 1 : null,
    activeIndex,
    activeIndex < items.length - 1 ? activeIndex + 1 : null
  ].filter((index): index is number => index !== null)
  const isSwipeActive = Boolean(pageStyle.transition)

  return (
    <div className="swipe-pages">
      {pageIndexes.map((index) => {
        const item = items[index]
        const isCurrent = index === activeIndex
        const position = isCurrent
          ? 'current'
          : index < activeIndex
            ? 'previous'
            : 'next'

        return (
          <div
            key={getSwipePageKey(item, index)}
            className="swipe-page"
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
