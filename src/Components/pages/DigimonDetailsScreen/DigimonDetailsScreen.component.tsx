import { useCallback } from 'react'

import type { DigimonDetailsAction } from '@/Types'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.constants'

import { getDigimonDisplayName } from '@/Helpers/Digimon'
import { getTexts } from '@/Helpers/Language'
import { useGameCollection } from '@/Helpers/Systems/Collection'
import {
  useDigimonDetailsCarousel,
  useDigimonDetailsPages,
  useDigimonDetailsScreenDialogs
} from '@/Helpers/Systems/DigimonDetails'

import { dispatchDigimonDetailsAction } from '@/Helpers/Systems/DigimonDetails/dispatchDigimonDetailsAction.helper'

import { useDigimonCollectionStore } from '@/stores/digimonCollection.store'
import { useGameNavigationStore } from '@/stores/gameNavigation.store'

import { DigimonDetailsCarousel } from '@/Components/organisms/DigimonDetailsCarousel'
import { DigimonDetailsScreenActions } from '@/Components/organisms/DigimonDetailsScreenActions'
import { ScreenCloseButton } from '@/Components/atoms/ScreenCloseButton'
import { ContentPanel } from '@/Components/molecules/ContentPanel'
import { ScreenLayout } from '@/Components/templates/ScreenLayout'

export function DigimonDetailsScreen() {
  const {
    handleTrain,
    handleEvolve,
    handleRename,
    handleDecompose
  } = useGameCollection()
  const handleAction = useCallback(
    (action: DigimonDetailsAction) =>
      dispatchDigimonDetailsAction(
        action,
        handleTrain,
        handleEvolve,
        handleRename,
        handleDecompose
      ),
    [handleTrain, handleEvolve, handleRename, handleDecompose]
  )
  const { pages, activeIndex } = useDigimonDetailsPages()
  const digimon = pages[activeIndex]

  if (!digimon) {
    throw new Error('DigimonDetailsScreen requires an active Digimon page')
  }

  const species = DIGIMON_SPECIES[digimon.speciesId]
  const returnFromDetails = useGameNavigationStore(
    (state) => state.returnFromDetails
  )
  const navigateSelectedDigimon = useDigimonCollectionStore(
    (state) => state.navigateSelectedDigimon
  )
  const dialogs = useDigimonDetailsScreenDialogs({
    digimon,
    onRename: (digimonId, nickname) =>
      handleAction({ type: 'rename', digimonId, nickname }),
    onDecompose: () => handleAction({ type: 'decompose' })
  })
  const displayName = getDigimonDisplayName(digimon, species)
  const carousel = useDigimonDetailsCarousel({
    canNavigatePrevious: activeIndex > 0,
    canNavigateNext: activeIndex < pages.length - 1,
    onNavigate: navigateSelectedDigimon
  })

  return (
    <ScreenLayout
      data-layer="foreground"
      data-touch-action="pan-y"
      data-enter-animation="slide-up"
      data-controls-placement="overlay"
      closeButton={
        <ScreenCloseButton
          ariaLabel={getTexts('GAME_DETAILS_BACK_LABEL')}
          title={getTexts('UI_BACK_TO_COLLECTION')}
          onClick={returnFromDetails}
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
      <ContentPanel>
        <DigimonDetailsCarousel
          pages={pages}
          activeIndex={activeIndex}
          pageStyle={carousel.pageStyle}
          onTransitionEnd={carousel.handleTransitionEnd}
          onAction={(action) =>
            action.type === 'request-rename'
              ? Promise.resolve(dialogs.openNickname()).then(() => true)
              : handleAction(action)
          }
        />
      </ContentPanel>
    </ScreenLayout>
  )
}
