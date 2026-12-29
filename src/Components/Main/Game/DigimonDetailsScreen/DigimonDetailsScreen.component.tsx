import type { FC } from 'react'

import type { DigimonDetailsScreenProps } from '@/Types'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.constants'

import { getDigimonDisplayName } from '@/Helpers/Digimon'
import { getTexts } from '@/Helpers/Language'
import {
  useDigimonDetailsCarousel,
  useDigimonDetailsScreenDialogs
} from '@/Helpers/Systems/DigimonDetails'

import { DigimonDetailsCarousel } from '@/Components/Main/Game/DigimonDetailsCarousel'
import { DigimonDetailsScreenActions } from '@/Components/Main/Game/DigimonDetailsScreenActions'
import { GameScreenBackButton } from '@/Components/Main/Game/GameScreenBackButton'
import { GameScreenContentPanel } from '@/Components/Main/Game/GameScreenContentPanel'
import { GameScreenLayout } from '@/Components/Main/Game/GameScreenLayout'

export const DigimonDetailsScreen: FC<DigimonDetailsScreenProps> = ({
  digimon,
  previousDigimon,
  nextDigimon,
  onBack,
  onDecompose,
  onNavigate,
  onTrain,
  onEvolve,
  onRename
}) => {
  const species = DIGIMON_SPECIES[digimon.speciesId]
  const dialogs = useDigimonDetailsScreenDialogs({
    digimon,
    onRename,
    onDecompose
  })
  const displayName = getDigimonDisplayName(digimon, species)
  const carousel = useDigimonDetailsCarousel({
    canNavigatePrevious: Boolean(previousDigimon),
    canNavigateNext: Boolean(nextDigimon),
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
          previousDigimon={previousDigimon}
          nextDigimon={nextDigimon}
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
