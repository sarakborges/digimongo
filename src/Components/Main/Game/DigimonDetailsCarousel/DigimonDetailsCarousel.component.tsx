import { GameSwipePages } from '../GameSwipePages'
import { DigimonDetailsCarouselPage } from '../DigimonDetailsCarouselPage'
import type { DigimonDetailsCarouselProps } from './DigimonDetailsCarousel.type'

export function DigimonDetailsCarousel({
  digimon,
  species,
  previousDigimon,
  previousSpecies,
  nextDigimon,
  nextSpecies,
  digitalEnergy,
  speciesCodes,
  fieldCodes,
  attributeCodes,
  onEvolve,
  pageStyle,
  interactionState,
  onTrain,
  onRequestRename,
  onTransitionEnd
}: DigimonDetailsCarouselProps) {
  const pages = [
    ...(previousDigimon
      ? [{ digimon: previousDigimon, species: previousSpecies }]
      : []),
    { digimon, species },
    ...(nextDigimon ? [{ digimon: nextDigimon, species: nextSpecies }] : [])
  ]

  return (
    <GameSwipePages
      items={pages}
      activeIndex={previousDigimon ? 1 : 0}
      getKey={(page) => page.digimon.id}
      variant="details"
      pageStyle={pageStyle}
      interactionState={interactionState}
      onTransitionEnd={onTransitionEnd}
      renderPage={(page, position) => (
        <DigimonDetailsCarouselPage
          digimon={page.digimon}
          species={page.species}
          idSuffix={position}
          digitalEnergy={digitalEnergy}
          speciesCodes={speciesCodes}
          fieldCodes={fieldCodes}
          attributeCodes={attributeCodes}
          onEvolve={position === 'current' ? onEvolve : undefined}
          onTrain={onTrain}
          onRequestRename={
            position === 'current' ? onRequestRename : undefined
          }
        />
      )}
    />
  )
}
