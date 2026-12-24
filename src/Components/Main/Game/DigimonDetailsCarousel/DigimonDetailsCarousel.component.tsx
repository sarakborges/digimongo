import type { DigimonDetailsCarouselProps } from './DigimonDetailsCarousel.type'
import { DigimonDetailsCarouselPage } from '../DigimonDetailsCarouselPage'

import './DigimonDetailsCarousel.style.css'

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
  return (
    <div className="digimon-details-carousel-viewport">
      {previousDigimon && (
        <DigimonDetailsCarouselPage
          digimon={previousDigimon}
          species={previousSpecies}
          position="previous"
          idSuffix="previous"
          digitalEnergy={digitalEnergy}
          speciesCodes={speciesCodes}
          fieldCodes={fieldCodes}
          attributeCodes={attributeCodes}
          pageStyle={pageStyle}
          interactionState={interactionState}
          onTrain={onTrain}
        />
      )}
      <DigimonDetailsCarouselPage
        digimon={digimon}
        species={species}
        position="current"
        idSuffix="current"
        digitalEnergy={digitalEnergy}
        speciesCodes={speciesCodes}
        fieldCodes={fieldCodes}
        attributeCodes={attributeCodes}
        onEvolve={onEvolve}
        pageStyle={pageStyle}
        interactionState={interactionState}
        onTrain={onTrain}
        onRequestRename={onRequestRename}
        onTransitionEnd={onTransitionEnd}
      />
      {nextDigimon && (
        <DigimonDetailsCarouselPage
          digimon={nextDigimon}
          species={nextSpecies}
          position="next"
          idSuffix="next"
          digitalEnergy={digitalEnergy}
          speciesCodes={speciesCodes}
          fieldCodes={fieldCodes}
          attributeCodes={attributeCodes}
          pageStyle={pageStyle}
          interactionState={interactionState}
          onTrain={onTrain}
        />
      )}
    </div>
  )
}
