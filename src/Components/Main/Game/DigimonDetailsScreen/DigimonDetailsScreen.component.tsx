import type { FC } from 'react'

import type { DigimonDetailsScreenProps } from '../../../../Types'
import { DigimonDetailsCarousel } from '../DigimonDetailsCarousel'
import { DigimonDetailsScreenActions } from '../DigimonDetailsScreenActions'
import { GameScreenBackButton } from '../GameScreenBackButton'
import { GameScreenContentPanel } from '../GameScreenContentPanel'
import { GameScreenLayout } from '../GameScreenLayout'

import { getDigimonDisplayName } from '../../../../Helpers/Digimon'
import { getTexts } from '../../../../Helpers/Language'
import {
  useDigimonDetailsCarousel,
  useDigimonDetailsScreenDialogs
} from '../../../../Helpers/Systems/DigimonDetails'


export const DigimonDetailsScreen: FC<DigimonDetailsScreenProps> = ({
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
  onBack,
  onDecompose,
  onNavigate,
  onTrain,
  onEvolve,
  canNavigatePrevious,
  canNavigateNext,
  onRename
}) => {
  const dialogs = useDigimonDetailsScreenDialogs({
    digimon,
    onRename,
    onDecompose
  })
  const displayName = getDigimonDisplayName(digimon, species)
  const carousel = useDigimonDetailsCarousel({
    canNavigatePrevious,
    canNavigateNext,
    onNavigate
  })

  return (
    <GameScreenLayout
      layer="foreground"
      touchAction="pan-y"
      enterAnimation="slide-up"
      controlsPlacement="overlay"
      closeButton={
        <GameScreenBackButton
          ariaLabel={getTexts('GAME_DETAILS_BACK_LABEL')}
          title={getTexts('UI_BACK_TO_COLLECTION')}
          onClick={onBack}
        />
      }
      controls={
        <DigimonDetailsScreenActions
          displayName={displayName}
          onDecompose={dialogs.openDecompose}
          dialogs={dialogs}
        />
      }
      onPointerDown={carousel.handlePointerDown}
      onPointerMove={carousel.handlePointerMove}
      onPointerUp={carousel.handlePointerUp}
      onPointerCancel={carousel.handlePointerCancel}
      aria-label={getTexts('GAME_DETAILS_SCREEN_LABEL', {
        '{{NAME}}': displayName
      })}
    >
      <GameScreenContentPanel>
        <DigimonDetailsCarousel
          digimon={digimon}
          species={species}
          previousDigimon={previousDigimon}
          previousSpecies={previousSpecies}
          nextDigimon={nextDigimon}
          nextSpecies={nextSpecies}
          digitalEnergy={digitalEnergy}
          speciesCodes={speciesCodes}
          fieldCodes={fieldCodes}
          attributeCodes={attributeCodes}
          pageStyle={carousel.pageStyle}
          interactionState={carousel.interactionState}
          onTrain={onTrain}
          onEvolve={onEvolve}
          onRequestRename={dialogs.openNickname}
          onTransitionEnd={carousel.handleTransitionEnd}
        />
      </GameScreenContentPanel>
    </GameScreenLayout>
  )
}
