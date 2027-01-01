import type { DigimonDetailsCarouselProps } from '@/Components/organisms/DigimonDetailsCarousel/DigimonDetailsCarousel.Type'
import { DigimonDetailsScreenPage } from '@/Components/organisms/DigimonDetailsScreenPage/Index'
import { SwipePages } from '@/Components/molecules/SwipePages/Index'

export function DigimonDetailsCarousel({
  pages,
  activeIndex,
  pageStyle,
  onTransitionEnd,
  onAction
}: DigimonDetailsCarouselProps) {
  return (
    <div data-swipe-variant="details">
      <SwipePages
        items={pages}
        activeIndex={activeIndex}
        pageStyle={pageStyle}
        onTransitionEnd={onTransitionEnd}
        renderPage={(page, position) => (
          <DigimonDetailsScreenPage
            digimon={page}
            onEvolve={
              position === 'current'
                ? (patternId, composition) =>
                    onAction({ type: 'evolve', patternId, composition })
                : undefined
            }
            onTrain={() => onAction({ type: 'train' })}
            onRequestRename={
              position === 'current'
                ? () => onAction({ type: 'request-rename' }).then(() => undefined)
                : undefined
            }
          />
        )}
      />
    </div>
  )
}
