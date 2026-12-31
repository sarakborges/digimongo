import type { FC } from 'react'
import { FaArrowDownAZ, FaBolt, FaClock, FaLayerGroup } from 'react-icons/fa6'

import { useDigimonCollectionStore } from '@/stores/digimonCollection.store'
import { useGameNavigationStore } from '@/stores/gameNavigation.store'

import { DIGIMON_COLLECTION_TAB_VALUES } from '@/Constants/DigimonCollection.constants'
import { getTexts } from '@/Helpers/Language'
import { useDigimonCollectionScreen } from '@/Helpers/Systems/Collection'
import { usePlayerDigitamas } from '@/Helpers/Systems/Digitamas'
import { useGameTabsSwipe } from '@/Helpers/Systems/GameTabs'

import { ScreenLayout } from '@/Components/templates/ScreenLayout'

import { ScreenCloseButton } from '@/Components/atoms/ScreenCloseButton'
import { ContentPanel } from '@/Components/molecules/ContentPanel'
import { DigimonCollectionSearch } from '@/Components/molecules/DigimonCollectionSearch'
import { DigimonCollectionTabs } from '@/Components/molecules/DigimonCollectionTabs'
import { ListViewControls } from '@/Components/molecules/ListViewControls'
import type { ListSortOption } from '@/Components/molecules/ListSortOption/ListSortOption.type'
import { ScrollArea } from '@/Components/atoms/ScrollArea'
import { SwipePages } from '@/Components/molecules/SwipePages'
import { ListSortScreen } from '@/Components/organisms/ListSortScreen'
import { DigimonCollectionDigimonPage } from '@/Components/organisms/DigimonCollectionDigimonPage'
import { DigitamaCollectionList } from '@/Components/organisms/DigitamaCollectionList'
import type { DigimonCollectionScreenProps } from '@/Components/pages/DigimonCollectionScreen/DigimonCollectionScreen.type'
import type { DigimonCollectionSortMethod } from '@/Types'

export const DigimonCollectionScreen: FC<DigimonCollectionScreenProps> = ({
  hidden = false
}) => {
  const { digitamas } = usePlayerDigitamas()
  const screen = useDigimonCollectionScreen()
  const selectDigimon = useDigimonCollectionStore(
    (state) => state.selectDigimon
  )
  const handleBackToMenu = useGameNavigationStore(
    (state) => state.handleBackToMenu
  )
  const openDetails = useGameNavigationStore((state) => state.openDetails)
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

  if (hidden) return null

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
        <DigimonCollectionTabs
          activeTab={screen.activeTab}
          collectionCount={screen.collectionCount}
          digitamaCount={digitamas.length}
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
              <DigimonCollectionSearch
                value={screen.searchTerm}
                onChange={screen.setSearchTerm}
              />
            )}
            <ScrollArea>
              {tab === 'digimons' ? (
                <DigimonCollectionDigimonPage
                  collectionCount={screen.collectionCount}
                  displayFormat={screen.displayFormat}
                  visibleDigimons={screen.visibleDigimons}
                  sortMethod={screen.sortMethod}
                  onSelect={(digimon) => {
                    selectDigimon(digimon.id)
                    openDetails('collection')
                  }}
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
