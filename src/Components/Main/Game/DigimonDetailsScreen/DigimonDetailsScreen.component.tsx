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
  pages,
  activeIndex,
  onNavigate,
  onAction
}) => {
  const digimon = pages[activeIndex]

  if (!digimon) {
    throw new Error('DigimonDetailsScreen requires an active Digimon page')
  }

  const species = DIGIMON_SPECIES[digimon.speciesId]
  const dialogs = useDigimonDetailsScreenDialogs({
    digimon,
    onRename: (digimonId, nickname) =>
      onAction({ type: 'rename', digimonId, nickname }),
    onDecompose: () => onAction({ type: 'decompose' })
  })
  const displayName = getDigimonDisplayName(digimon, species)
  const carousel = useDigimonDetailsCarousel({
    canNavigatePrevious: activeIndex > 0,
    canNavigateNext: activeIndex < pages.length - 1,
    onNavigate
  })

  return (
    <GameScreenLayout
      data-layer="foreground"
      data-touch-action="pan-y"
      data-enter-animation="slide-up"
      data-controls-placement="overlay"
      closeButton={
        <GameScreenBackButton
          ariaLabel={getTexts('GAME_DETAILS_BACK_LABEL')}
          title={getTexts('UI_BACK_TO_COLLECTION')}
          onClick={() => onNavigate('back')}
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
          pages={pages}
          activeIndex={activeIndex}
          pageStyle={carousel.pageStyle}
          onTransitionEnd={carousel.handleTransitionEnd}
          onAction={(action) =>
            action.type === 'request-rename'
              ? Promise.resolve(dialogs.openNickname()).then(() => true)
              : onAction(action)
          }
        />
      </GameScreenContentPanel>
    </GameScreenLayout>
  )
}
