import { DigimonDetailsScreenPage } from '../DigimonDetailsScreenPage'
import { MainScreenBackdrop } from '../../MainScreenBackdrop'
import type { DigimonDetailsCarouselPageProps } from './DigimonDetailsCarouselPage.type'

import './DigimonDetailsCarouselPage.style.css'

export function DigimonDetailsCarouselPage({
  digimon,
  species,
  position,
  idSuffix,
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
}: DigimonDetailsCarouselPageProps) {
  return (
    <div
      className="digimon-details-screen-page"
      data-position={position}
      data-interaction={interactionState}
      style={pageStyle}
      aria-hidden={position === 'current' ? undefined : true}
      onTransitionEnd={onTransitionEnd}
    >
      <MainScreenBackdrop />
      <DigimonDetailsScreenPage
        key={digimon.id}
        digimon={digimon}
        species={species}
        idSuffix={idSuffix}
        digitalEnergy={digitalEnergy}
        speciesCodes={speciesCodes}
        fieldCodes={fieldCodes}
        attributeCodes={attributeCodes}
        onTrain={onTrain}
        onEvolve={position === 'current' ? onEvolve : undefined}
        onRequestRename={onRequestRename}
      />
    </div>
  )
}
