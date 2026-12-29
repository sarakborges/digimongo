import type { DigimonDetailsCarouselProps } from '@/Components/Main/Game/DigimonDetailsCarousel/DigimonDetailsCarousel.type'
import { DigimonDetailsScreenPage } from '@/Components/Main/Game/DigimonDetailsScreenPage'
import { GameSwipePages } from '@/Components/Main/Game/GameSwipePages'

export function DigimonDetailsCarousel({
  pages,
  activeIndex,
  pageStyle,
  onTransitionEnd,
  onAction
}: DigimonDetailsCarouselProps) {
  return (
    <div data-game-swipe-variant="details">
      <GameSwipePages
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
