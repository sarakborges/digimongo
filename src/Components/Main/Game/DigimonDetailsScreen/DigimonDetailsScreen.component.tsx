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

export const DigimonDetailsScreen: FC<DigimonDetailsScreenProps> = (props) => {
  const dialogs = useDigimonDetailsScreenDialogs({
    digimon: props.digimon,
    onRename: props.onRename,
    onDecompose: props.onDecompose
  })
  const displayName = getDigimonDisplayName(props.digimon, props.species)
  const carousel = useDigimonDetailsCarousel({
    canNavigatePrevious: props.canNavigatePrevious,
    canNavigateNext: props.canNavigateNext,
    onNavigate: props.onNavigate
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
          onClick={props.onBack}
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
        digimon={props.digimon}
        species={props.species}
        previousDigimon={props.previousDigimon}
        previousSpecies={props.previousSpecies}
        nextDigimon={props.nextDigimon}
        nextSpecies={props.nextSpecies}
        digitalEnergy={props.digitalEnergy}
        speciesCodes={props.speciesCodes}
        pageStyle={carousel.pageStyle}
        interactionClass={carousel.interactionClass}
        onTrain={props.onTrain}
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
