import { FaArrowDownAZ, FaLayerGroup, FaShieldHalved } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'
import { useDigitalEncyclopedia } from '@/Helpers/Systems/Encyclopedia'
import { usePlayerProfile } from '@/Helpers/Systems/Profile'

import { ListViewControls } from '@/Components/molecules/ListViewControls'
import type { ListSortOption } from '@/Components/molecules/ListSortOption/ListSortOption.type'
import { ListSortScreen } from '@/Components/organisms/ListSortScreen'
import '@/Components/pages/DigitalEncyclopediaScreen/DigitalEncyclopediaScreen.style.css'
import { DigitalEncyclopediaScreenContent } from '@/Components/organisms/DigitalEncyclopediaScreenContent'
import { FirstVisitIntroductionModal } from '@/Components/organisms/FirstVisitIntroductionModal'
import { ScreenCloseButton } from '@/Components/atoms/ScreenCloseButton'
import { ScreenLayout } from '@/Components/templates/ScreenLayout'
import type { DigitalEncyclopediaSortMethod } from '@/Types'

export function DigitalEncyclopediaScreen() {
  const screen = useDigitalEncyclopedia()
  const { profile, markPageSeen } = usePlayerProfile()
  const showIntroduction =
    !profile?.seenPages.includes('encyclopedia')
  const sortOptions: ListSortOption<DigitalEncyclopediaSortMethod>[] = [
    {
      value: 'name',
      label: getTexts('GAME_ENCYCLOPEDIA_SORT_NAME'),
      icon: <FaArrowDownAZ aria-hidden="true" />
    },
    {
      value: 'stage',
      label: getTexts('GAME_ENCYCLOPEDIA_SORT_STAGE'),
      icon: <FaLayerGroup aria-hidden="true" />
    },
    {
      value: 'attribute',
      label: getTexts('GAME_ENCYCLOPEDIA_SORT_ATTRIBUTE'),
      icon: <FaShieldHalved aria-hidden="true" />
    }
  ]

  return (
    <ScreenLayout
      data-layer="foreground"
      data-enter-animation="fade"
      data-screen="digital-encyclopedia"
      data-details-open={screen.selectedSpecies ? 'true' : undefined}
      aria-label={getTexts('GAME_ENCYCLOPEDIA_SCREEN_LABEL')}
      closeButton={
        <ScreenCloseButton
          ariaLabel={
            screen.selectedSpecies
              ? getTexts('GAME_ENCYCLOPEDIA_LIST_BACK_LABEL')
              : getTexts('GAME_ENCYCLOPEDIA_BACK_LABEL')
          }
          onClick={screen.handleBack}
        />
      }
      controls={
        !screen.selectedSpecies && !showIntroduction ? (
          <ListViewControls
            format={screen.viewFormat}
            onFormatChange={screen.setViewFormat}
          >
            <ListSortScreen
              sortValue={screen.sortMethod}
              sortDirection={screen.sortDirection}
              sortOptions={sortOptions}
              sortMenuLabel={getTexts('GAME_ENCYCLOPEDIA_SORT_MENU_LABEL')}
              onSortChange={screen.handleSortChange}
            />
          </ListViewControls>
        ) : null
      }
    >
      <DigitalEncyclopediaScreenContent
        allSpeciesList={screen.allSpeciesList}
        selectedSpecies={screen.selectedSpecies}
        sortMethod={screen.sortMethod}
        viewFormat={screen.viewFormat}
        onSelectSpecies={screen.handleSelectSpecies}
      />
      {showIntroduction && (
        <FirstVisitIntroductionModal
          title={getTexts('GAME_ENCYCLOPEDIA_INTRODUCTION_TITLE')}
          description={getTexts('GAME_ENCYCLOPEDIA_INTRODUCTION_DESCRIPTION')}
          onContinue={() => {
            void markPageSeen('encyclopedia')
          }}
        />
      )}
    </ScreenLayout>
  )
}
