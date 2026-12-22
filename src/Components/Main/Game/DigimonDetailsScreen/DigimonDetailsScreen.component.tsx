import type { FC } from 'react'

import type { DigimonDetailsScreenProps } from '../../../../Types'
import { DigimonDetailsCarousel } from '../DigimonDetailsCarousel'
import { DigimonDetailsScreenActions } from '../DigimonDetailsScreenActions'
import { DigimonDetailsScreenDialogs } from '../DigimonDetailsScreenDialogs'
import { GameScreenBackButton } from '../GameScreenBackButton'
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
  onBack,
  onDecompose,
  onNavigate,
  onTrain,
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
      onPointerDown={carousel.handlePointerDown}
      onPointerMove={carousel.handlePointerMove}
      onPointerUp={carousel.handlePointerUp}
      onPointerCancel={carousel.handlePointerCancel}
      aria-label={getTexts('GAME_DETAILS_SCREEN_LABEL', {
        '{{NAME}}': displayName
      })}
      closeButton={
        <GameScreenBackButton
          ariaLabel={getTexts('GAME_DETAILS_BACK_LABEL')}
          title={getTexts('UI_BACK_TO_COLLECTION')}
          onClick={onBack}
        />
      }
      controlButtons={
        <DigimonDetailsScreenActions
          displayName={displayName}
          onDecompose={dialogs.openDecompose}
        />
      }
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
        onRequestRename={dialogs.openNickname}
        onTransitionEnd={carousel.handleTransitionEnd}
      />
      <DigimonDetailsScreenDialogs
        displayName={displayName}
        nicknameOpen={dialogs.nicknameOpen}
        decomposeOpen={dialogs.decomposeOpen}
        nickname={dialogs.nickname}
        onNicknameChange={dialogs.setNickname}
        onNicknameCancel={dialogs.cancelNickname}
        onNicknameSave={dialogs.saveNickname}
        nicknameIsSaving={dialogs.nicknameIsSaving}
        nicknameHasError={dialogs.nicknameHasError}
        onRetryNicknameSave={dialogs.retryNicknameSave}
        onDecomposeCancel={dialogs.cancelDecompose}
        onDecomposeConfirm={dialogs.confirmDecompose}
        decomposeIsSaving={dialogs.decomposeIsSaving}
        decomposeHasError={dialogs.decomposeHasError}
        onRetryDecompose={dialogs.retryDecompose}
      />
    </GameScreenLayout>
  )
}
