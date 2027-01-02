import { getTexts } from '@/Helpers/Language/Index'
import {
  getDigitalEncyclopediaSortOptions,
  useDigitalEncyclopedia
} from '@/Helpers/Systems/Encyclopedia/Index'
import { useFirstVisitIntroduction } from '@/Helpers/Systems/Profile/Index'

import { ScreenCloseButton } from '@/Components/Atoms/ScreenCloseButton/Index'
import { ListViewControls } from '@/Components/Molecules/ListViewControls/Index'
import { DigitalEncyclopediaScreenContent } from '@/Components/Organisms/DigitalEncyclopediaScreenContent/Index'
import { FirstVisitIntroductionModal } from '@/Components/Organisms/FirstVisitIntroductionModal/Index'
import { ListSortScreen } from '@/Components/Organisms/ListSortScreen/Index'
import { ScreenLayout } from '@/Components/Templates/ScreenLayout/Index'

import './DigitalEncyclopediaScreen.Style.css'

export function DigitalEncyclopediaScreen() {
  const screen = useDigitalEncyclopedia()
  const { showIntroduction, handleContinue } =
    useFirstVisitIntroduction('encyclopedia')
  const sortOptions = getDigitalEncyclopediaSortOptions()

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
      />
      {showIntroduction && (
        <FirstVisitIntroductionModal
          title={getTexts('GAME_ENCYCLOPEDIA_INTRODUCTION_TITLE')}
          description={getTexts('GAME_ENCYCLOPEDIA_INTRODUCTION_DESCRIPTION')}
          onContinue={handleContinue}
        />
      )}
    </ScreenLayout>
  )
}
