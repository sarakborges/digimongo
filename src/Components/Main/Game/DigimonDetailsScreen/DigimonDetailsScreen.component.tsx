import type { FC } from 'react'

import type { DigimonDetailsScreenProps } from '../../../../Types'
import { DigimonDetailsCarousel } from '../DigimonDetailsCarousel'
import { DigimonDetailsScreenActions } from '../DigimonDetailsScreenActions'
import { DigimonDetailsScreenDialogs } from '../DigimonDetailsScreenDialogs'
import { GameScreenBackButton } from '../GameScreenBackButton'
import { GameScreenContentPanel } from '../GameScreenContentPanel'
import { GameScreenLayout } from '../GameScreenLayout'

import { getDigimonDisplayName } from '../../../../Helpers/Digimon'
import { getTexts } from '../../../../Helpers/Language'
import {
  useDigimonDetailsCarousel,
  useDigimonDetailsScreenDialogs
} from '../../../../Helpers/Systems/DigimonDetails'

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
      className="digimon-details-screen game-screen-surface"
      closeButton={
        <GameScreenBackButton
          ariaLabel={getTexts('GAME_DETAILS_BACK_LABEL')}
          title={getTexts('UI_BACK_TO_COLLECTION')}
          onClick={onBack}
        />
      }
      controls={
        <>
          <DigimonDetailsScreenActions
            displayName={displayName}
            onDecompose={dialogs.openDecompose}
          />
          <DigimonDetailsScreenDialogs
            displayName={displayName}
            dialogs={dialogs}
          />
        </>
      }
      onPointerDown={carousel.handlePointerDown}
      onPointerMove={carousel.handlePointerMove}
      onPointerUp={carousel.handlePointerUp}
      onPointerCancel={carousel.handlePointerCancel}
      aria-label={getTexts('GAME_DETAILS_SCREEN_LABEL', {
        '{{NAME}}': displayName
      })}
    >
      <GameScreenContentPanel className="digimon-details-screen-content">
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
          interactionClass={carousel.interactionClass}
          onTrain={onTrain}
          onEvolve={onEvolve}
          onRequestRename={dialogs.openNickname}
          onTransitionEnd={carousel.handleTransitionEnd}
        />
      </GameScreenContentPanel>
    </GameScreenLayout>
  )
}
