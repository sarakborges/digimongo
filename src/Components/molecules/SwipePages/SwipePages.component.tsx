import { getSwipePageKey } from '@/Components/molecules/SwipePages/getSwipePageKey.helper'
import type { SwipePagesProps } from '@/Components/molecules/SwipePages/SwipePages.type'
import '@/Components/molecules/SwipePages/SwipePages.style.css'

export function SwipePages<Item>({
  items,
  activeIndex,
  targetIndex,
  pageStyle,
  onTransitionEnd,
  renderPage,
  getKey,
  interactionState
}: SwipePagesProps<Item>) {
  if (items[activeIndex] === undefined) return null

  const hasTargetIndex =
    targetIndex !== undefined &&
    Number.isInteger(targetIndex) &&
    targetIndex >= 0 &&
    targetIndex < items.length &&
    targetIndex !== activeIndex
  const previousIndex =
    hasTargetIndex && targetIndex < activeIndex
      ? targetIndex
      : activeIndex - 1
  const nextIndex =
    hasTargetIndex && targetIndex > activeIndex
      ? targetIndex
      : activeIndex + 1
  const pageIndexes = [
    previousIndex >= 0 ? previousIndex : null,
    activeIndex,
    nextIndex < items.length ? nextIndex : null
  ].filter((index): index is number => index !== null)
  const isSwipeActive = Boolean(pageStyle.transition)

  return (
    <div className="swipe-pages" data-interaction-state={interactionState}>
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
            key={getKey?.(item, index) ?? getSwipePageKey(item, index)}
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
