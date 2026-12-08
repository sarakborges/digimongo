import type { FC } from 'react'

import { getDigimonDisplayName } from '../../../../Helpers/Digimon'
import { useDigimonDetailsCarousel } from '../../../../Helpers/Systems/DigimonDetails'
import type { DigimonDetailsScreenProps } from '../../../../Types'
import { getTexts } from '../../../../Helpers/Language'
import { DigimonDetailsCarousel } from '../DigimonDetailsCarousel'
import { DigimonDetailsScreenActions } from '../DigimonDetailsScreenActions'
import { DigimonDetailsScreenDialogs } from '../DigimonDetailsScreenDialogs'

import './DigimonDetailsScreen.style.css'

export const DigimonDetailsScreen: FC<DigimonDetailsScreenProps> = ({
  digimon,
  species,
  previousDigimon,
  previousSpecies,
  nextDigimon,
  nextSpecies,
  digitalEnergy,
  speciesCodes,
  onBack,
  onDecompose,
  onNavigate,
  onTrain,
  canNavigatePrevious,
  canNavigateNext,
  onRename
}) => {
  const displayName = getDigimonDisplayName(digimon, species)
  const carousel = useDigimonDetailsCarousel({
    canNavigatePrevious,
    canNavigateNext,
    onNavigate
  })

  return (
    <section
      className="digimon-details-screen game-screen-surface"
      onPointerDown={carousel.handlePointerDown}
      onPointerMove={carousel.handlePointerMove}
      onPointerUp={carousel.handlePointerUp}
      onPointerCancel={carousel.handlePointerCancel}
      aria-label={getTexts('GAME_DETAILS_SCREEN_LABEL', {
        '{{NAME}}': displayName
      })}
    >
      <DigimonDetailsCarousel
        digimon={digimon}
        species={species}
        previousDigimon={previousDigimon}
        previousSpecies={previousSpecies}
        nextDigimon={nextDigimon}
        nextSpecies={nextSpecies}
        digitalEnergy={digitalEnergy}
        speciesCodes={speciesCodes}
        pageStyle={carousel.pageStyle}
        interactionClass={carousel.interactionClass}
        onTrain={onTrain}
        onRequestRename={() => window.dispatchEvent(new CustomEvent('digimon-details-rename'))}
        onTransitionEnd={carousel.handleTransitionEnd}
      />
      <DigimonDetailsScreenActions
        displayName={displayName}
        onBack={onBack}
        onDecompose={() => window.dispatchEvent(new CustomEvent('digimon-details-decompose'))}
      />
      <DigimonDetailsScreenDialogs
        digimon={digimon}
        displayName={displayName}
        onRename={onRename}
        onDecompose={onDecompose}
      />
    </section>
  )
}
