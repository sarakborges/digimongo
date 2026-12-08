import type { CapturedDigimon, DigimonSpecies } from '../../../../Types'
import { DigimonDetailsScreenPage } from '../DigimonDetailsScreenPage'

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
  pageStyle: React.CSSProperties
  interactionClass: string
  onTrain: () => void
  onRequestRename: () => void
  onTransitionEnd: React.TransitionEventHandler<HTMLDivElement>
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
  pageStyle,
  interactionClass,
  onTrain,
  onRequestRename,
  onTransitionEnd
}: DigimonDetailsCarouselProps) {
  return (
    <>
      {previousDigimon && (
        <div
          className={[
            'digimon-details-screen-page',
            'game-screen-surface',
            'digimon-details-screen-page-previous',
            interactionClass
          ].filter(Boolean).join(' ')}
          style={pageStyle}
          aria-hidden="true"
        >
          <DigimonDetailsScreenPage
            key={previousDigimon.id}
            digimon={previousDigimon}
            species={previousSpecies}
            idSuffix="previous"
            digitalEnergy={digitalEnergy}
            speciesCodes={speciesCodes}
            onTrain={onTrain}
          />
        </div>
      )}
      <div
        className={[
          'digimon-details-screen-page',
          'game-screen-surface',
          'digimon-details-screen-page-current',
          interactionClass
        ].filter(Boolean).join(' ')}
        style={pageStyle}
        onTransitionEnd={onTransitionEnd}
      >
        <DigimonDetailsScreenPage
          key={digimon.id}
          digimon={digimon}
          species={species}
          idSuffix="current"
          digitalEnergy={digitalEnergy}
          speciesCodes={speciesCodes}
          onTrain={onTrain}
          onRequestRename={onRequestRename}
        />
      </div>
      {nextDigimon && (
        <div
          className={[
            'digimon-details-screen-page',
            'game-screen-surface',
            'digimon-details-screen-page-next',
            interactionClass
          ].filter(Boolean).join(' ')}
          style={pageStyle}
          aria-hidden="true"
        >
          <DigimonDetailsScreenPage
            key={nextDigimon.id}
            digimon={nextDigimon}
            species={nextSpecies}
            idSuffix="next"
            digitalEnergy={digitalEnergy}
            speciesCodes={speciesCodes}
            onTrain={onTrain}
          />
        </div>
      )}
    </>
  )
}
