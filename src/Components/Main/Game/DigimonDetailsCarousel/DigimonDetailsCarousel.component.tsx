import type { DigimonDetailsCarouselProps } from '@/Components/Main/Game/DigimonDetailsCarousel/DigimonDetailsCarousel.type'
import { DigimonDetailsScreenPage } from '@/Components/Main/Game/DigimonDetailsScreenPage'
import { GameSwipePages } from '@/Components/Main/Game/GameSwipePages'

export function DigimonDetailsCarousel({
  digimon,
  previousDigimon,
  nextDigimon,
  onEvolve,
  pageStyle,
  onTrain,
  onRequestRename,
  onTransitionEnd
}: DigimonDetailsCarouselProps) {
  const pages = [
    ...(previousDigimon ? [previousDigimon] : []),
    digimon,
    ...(nextDigimon ? [nextDigimon] : [])
  ]

  return (
    <div className="digimon-details-carousel-pages">
      <GameSwipePages
        items={pages}
        activeIndex={previousDigimon ? 1 : 0}
        pageStyle={pageStyle}
        onTransitionEnd={onTransitionEnd}
        renderPage={(page, position) => (
          <DigimonDetailsScreenPage
            digimon={page}
            onEvolve={position === 'current' ? onEvolve : undefined}
            onTrain={onTrain}
            onRequestRename={position === 'current' ? onRequestRename : undefined}
          />
        )}
      />
    </div>
  )
}
