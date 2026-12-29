import type { DigimonDetailsCarouselProps } from '@/Components/Main/Game/DigimonDetailsCarousel/DigimonDetailsCarousel.type'
import { DigimonDetailsScreenPage } from '@/Components/Main/Game/DigimonDetailsScreenPage'
import { GameSwipePages } from '@/Components/Main/Game/GameSwipePages'

export function DigimonDetailsCarousel({
  digimon,
  previousDigimon,
  nextDigimon,
  onEvolve,
  pageStyle,
  interactionState,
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
    <GameSwipePages
      items={pages}
      activeIndex={previousDigimon ? 1 : 0}
      getKey={(page) => page.id}
      variant="details"
      pageStyle={pageStyle}
      interactionState={interactionState}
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
  )
}
