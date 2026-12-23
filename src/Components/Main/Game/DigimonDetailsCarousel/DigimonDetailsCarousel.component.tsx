import type { CSSProperties, TransitionEventHandler } from 'react'

import type {
  CapturedDigimon,
  DigimonEvolutionSelection,
  DigimonSpecies
} from '../../../../Types'
import { DigimonDetailsCarouselPage } from '../DigimonDetailsCarouselPage'

import './DigimonDetailsCarousel.style.css'

type DigimonDetailsCarouselProps = {
  digimon: CapturedDigimon
  species?: DigimonSpecies
  previousDigimon?: CapturedDigimon
  previousSpecies?: DigimonSpecies
  nextDigimon?: CapturedDigimon
  nextSpecies?: DigimonSpecies
  digitalEnergy: number
  speciesCodes: Record<string, number>
  fieldCodes: Record<string, number>
  attributeCodes: Record<string, number>
  onEvolve: (
    patternId: string,
    composition: DigimonEvolutionSelection[]
  ) => Promise<boolean>
  pageStyle: CSSProperties
  interactionClass: string
  onTrain: () => Promise<boolean>
  onRequestRename: () => void
  onTransitionEnd: TransitionEventHandler<HTMLDivElement>
}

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
  interactionClass,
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
          interactionClass={interactionClass}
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
        interactionClass={interactionClass}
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
          interactionClass={interactionClass}
          onTrain={onTrain}
        />
      )}
    </div>
  )
}
