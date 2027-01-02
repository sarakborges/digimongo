import { useDigimonCollectionStore } from '@/Stores/DigimonCollection.Store'
import { useGameNavigationStore } from '@/Stores/GameNavigation.Store'
import { FaTrashCan } from 'react-icons/fa6'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.Constants'

import { getDigimonDisplayName } from '@/Helpers/Digimon/Index'
import { getTexts } from '@/Helpers/Language/Index'
import {
  useDigimonDetailsAction,
  useDigimonDetailsCarousel,
  useDigimonDetailsPages,
  useDigimonDetailsScreenDialogs
} from '@/Helpers/Systems/DigimonDetails/Index'

import { Button } from '@/DesignSystem/Button/Index'

import { ScreenCloseButton } from '@/Components/Atoms/ScreenCloseButton/Index'
import { ContentPanel } from '@/Components/Molecules/ContentPanel/Index'
import { DigimonDetailsCarousel } from '@/Components/Organisms/DigimonDetailsCarousel/Index'
import { DigimonDetailsScreenDialogs } from '@/Components/Organisms/DigimonDetailsScreenDialogs/Index'
import { ScreenLayout } from '@/Components/Templates/ScreenLayout/Index'

export function DigimonDetailsScreen() {
  const handleAction = useDigimonDetailsAction()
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
        <>
          <Button
            type="button"
            size="control"
            variant="danger"
            data-control="decompose"
            aria-label={getTexts('GAME_DETAILS_DECOMPOSE_LABEL', {
              '{{NAME}}': displayName
            })}
            title={getTexts('GAME_DETAILS_DECOMPOSE_TITLE')}
            onClick={dialogs.openDecompose}
          >
            <FaTrashCan aria-hidden="true" />
          </Button>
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
