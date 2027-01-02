
import { DIGIMON_COLLECTION_TAB_VALUES } from '@/Constants/DigimonCollection.Constants'

import { getTexts } from '@/Helpers/Language/Index'
import {
  useDigimonCollectionScreen
} from '@/Helpers/Systems/Collection/Index'
import { useGameTabsSwipe } from '@/Helpers/Systems/GameTabs/Index'

import { ScreenCloseButton } from '@/Components/Atoms/ScreenCloseButton/Index'
import { ContentPanel } from '@/Components/Molecules/ContentPanel/Index'
import { ListViewControls } from '@/Components/Molecules/ListViewControls/Index'
import { SwipePages } from '@/Components/Molecules/SwipePages/Index'
import { TabBar } from '@/Components/Molecules/TabBar/Index'
import { CapturedDigimonList } from '@/Components/Organisms/CapturedDigimonList/Index'
import { DigitamaCollectionList } from '@/Components/Organisms/DigitamaCollectionList/Index'
import { ListSortScreen } from '@/Components/Organisms/ListSortScreen/Index'
import { ScreenLayout } from '@/Components/Templates/ScreenLayout/Index'

export function DigimonCollectionScreen() {
  const screen = useDigimonCollectionScreen()
  const swipe = useGameTabsSwipe({
    activeTab: screen.activeTab,
    tabValues: DIGIMON_COLLECTION_TAB_VALUES,
    onNavigate: screen.setActiveTab
  })

  if (!screen.isVisible) return null

  return (
    <ScreenLayout
      data-enter-animation="slide-up"
      closeButton={
        <ScreenCloseButton
          ariaLabel={getTexts('UI_BACK_TO_MENU')}
          onClick={screen.handleBackToMenu}
        />
      }
      tabs={
        <TabBar
          activeTab={screen.activeTab}
          tabs={screen.tabs}
          ariaLabel={getTexts('GAME_COLLECTION_SCREEN_LABEL')}
          onChange={swipe.navigateTo}
        />
      }
      controls={
        screen.activeTab === 'digimons' ? (
          <ListViewControls
            format={screen.displayFormat}
            onFormatChange={screen.setDisplayFormat}
          >
            <ListSortScreen
              sortValue={screen.sortMethod}
              sortDirection={screen.sortDirection}
              sortOptions={screen.sortOptions}
              sortMenuLabel={getTexts('GAME_COLLECTION_SORT_MENU_LABEL')}
              onSortChange={screen.handleSortMethodChange}
            />
          </ListViewControls>
        ) : null
      }
      data-touch-action="pan-y"
      data-game-tabs-swipe
      onPointerDown={swipe.handlePointerDown}
      onPointerMove={swipe.handlePointerMove}
      onPointerUp={swipe.handlePointerUp}
      onPointerCancel={swipe.handlePointerCancel}
      aria-label={getTexts('GAME_COLLECTION_SCREEN_LABEL')}
    >
      <SwipePages
        items={DIGIMON_COLLECTION_TAB_VALUES}
        activeIndex={DIGIMON_COLLECTION_TAB_VALUES.indexOf(screen.activeTab)}
        pageStyle={swipe.pageStyle}
        onTransitionEnd={swipe.handleTransitionEnd}
        renderPage={(tab) => (
          <ContentPanel role="tabpanel">
            {tab === 'digimons' ? (
              <CapturedDigimonList
                groups={screen.groups}
                displayFormat={screen.displayFormat}
                searchTerm={screen.searchTerm}
                collectionCount={screen.collectionCount}
                onSearchChange={screen.setSearchTerm}
              />
            ) : (
              <DigitamaCollectionList digitamas={screen.digitamas} />
            )}
          </ContentPanel>
        )}
      />
    </ScreenLayout>
  )
}
