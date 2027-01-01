import type { FC } from 'react'

import { useGameNavigationStore } from '@/Stores/GameNavigation.Store'
import { FaArrowDownAZ, FaBolt, FaClock, FaLayerGroup } from 'react-icons/fa6'

import type { DigimonCollectionSortMethod } from '@/Types/Index'

import { DIGIMON_COLLECTION_TAB_VALUES } from '@/Constants/DigimonCollection.Constants'

import { getTextLocale, getTexts } from '@/Helpers/Language/Index'
import { useDigimonCollectionScreen } from '@/Helpers/Systems/Collection/Index'
import { usePlayerDigitamas } from '@/Helpers/Systems/Digitamas/Index'
import { useGameTabsSwipe } from '@/Helpers/Systems/GameTabs/Index'

import { HeaderSearch } from '@/DesignSystem/HeaderSearch/Index'

import { ScreenCloseButton } from '@/Components/Atoms/ScreenCloseButton/Index'
import { ScrollArea } from '@/Components/Atoms/ScrollArea/Index'
import { ContentPanel } from '@/Components/Molecules/ContentPanel/Index'
import type { ListSortOption } from '@/Components/Molecules/ListSortOption/ListSortOption.Type'
import { ListViewControls } from '@/Components/Molecules/ListViewControls/Index'
import { SwipePages } from '@/Components/Molecules/SwipePages/Index'
import { TabBar } from '@/Components/Molecules/TabBar/Index'
import type { TabOption } from '@/Components/Molecules/TabBar/Index'
import { DigimonCollectionDigimonPage } from '@/Components/Organisms/DigimonCollectionDigimonPage/Index'
import { DigitamaCollectionList } from '@/Components/Organisms/DigitamaCollectionList/Index'
import { ListSortScreen } from '@/Components/Organisms/ListSortScreen/Index'
import { ScreenLayout } from '@/Components/Templates/ScreenLayout/Index'

export const DigimonCollectionScreen: FC = () => {
  const { digitamas } = usePlayerDigitamas()
  const screen = useDigimonCollectionScreen()
  const activeGameScreen = useGameNavigationStore(
    (state) => state.activeGameScreen
  )
  const handleBackToMenu = useGameNavigationStore(
    (state) => state.handleBackToMenu
  )
  const tabs: TabOption<(typeof DIGIMON_COLLECTION_TAB_VALUES)[number]>[] = [
    {
      value: 'digimons',
      label: getTexts('GAME_COLLECTION_TITLE'),
      subtitle: getTexts('GAME_COLLECTION_CAPTURED_COUNT', {
        '{{COUNT}}': screen.collectionCount.toLocaleString(getTextLocale())
      })
    },
    {
      value: 'digitamas',
      label: getTexts('GAME_COLLECTION_DIGITAMAS_TITLE'),
      subtitle: getTexts('GAME_COLLECTION_DIGITAMA_FOUND_COUNT', {
        '{{COUNT}}': digitamas.length.toLocaleString(getTextLocale())
      })
    }
  ]
  const sortOptions: ListSortOption<DigimonCollectionSortMethod>[] = [
    {
      value: 'recent',
      label: getTexts('GAME_COLLECTION_SORT_RECENT'),
      icon: <FaClock aria-hidden="true" />
    },
    {
      value: 'name',
      label: getTexts('GAME_COLLECTION_SORT_NAME'),
      icon: <FaArrowDownAZ aria-hidden="true" />
    },
    {
      value: 'stage',
      label: getTexts('GAME_COLLECTION_SORT_STAGE'),
      icon: <FaLayerGroup aria-hidden="true" />
    },
    {
      value: 'cp',
      label: getTexts('GAME_COLLECTION_SORT_CP'),
      icon: <FaBolt aria-hidden="true" />
    }
  ]
  const swipe = useGameTabsSwipe({
    activeTab: screen.activeTab,
    tabValues: DIGIMON_COLLECTION_TAB_VALUES,
    onNavigate: screen.setActiveTab
  })

  if (activeGameScreen === 'details') return null

  return (
    <ScreenLayout
      enterAnimation="slide-up"
      closeButton={
        <ScreenCloseButton
          ariaLabel={getTexts('UI_BACK_TO_MENU')}
          onClick={handleBackToMenu}
        />
      }
      tabs={
        <TabBar
          activeTab={screen.activeTab}
          tabs={tabs}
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
              sortOptions={sortOptions}
              sortMenuLabel={getTexts('GAME_COLLECTION_SORT_MENU_LABEL')}
              onSortChange={screen.handleSortMethodChange}
            />
          </ListViewControls>
        ) : null
      }
      touchAction="pan-y"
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
            {tab === 'digimons' && (
              <HeaderSearch
                id="digimon-collection-search"
                label={getTexts('GAME_COLLECTION_SEARCH_LABEL')}
                placeholder={getTexts('GAME_COLLECTION_SEARCH_PLACEHOLDER')}
                value={screen.searchTerm}
                clearLabel={getTexts('GAME_COLLECTION_CLEAR_SEARCH_LABEL')}
                onChange={screen.setSearchTerm}
              />
            )}
            <ScrollArea>
              {tab === 'digimons' ? (
                <DigimonCollectionDigimonPage
                  collectionCount={screen.collectionCount}
                  visibleDigimons={screen.visibleDigimons}
                  sortMethod={screen.sortMethod}
                />
              ) : (
                <DigitamaCollectionList digitamas={digitamas} />
              )}
            </ScrollArea>
          </ContentPanel>
        )}
      />
    </ScreenLayout>
  )
}
