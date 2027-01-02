import type { FC } from 'react'

import { useDigimonCollectionStore } from '@/Stores/DigimonCollection.Store'
import { useGameNavigationStore } from '@/Stores/GameNavigation.Store'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.Constants'
import { DIGIMON_COLLECTION_TAB_VALUES } from '@/Constants/DigimonCollection.Constants'

import { getTextLocale, getTexts } from '@/Helpers/Language/Index'
import {
  getDigimonCollectionEmptyState,
  getDigimonCollectionSortGroupLabel,
  getDigimonCollectionSortOptions,
  getDigimonCollectionTabOptions,
  getDigimonCollectionViewPresentation,
  useDigimonCollectionScreen
} from '@/Helpers/Systems/Collection/Index'
import { usePlayerDigitamas } from '@/Helpers/Systems/Digitamas/Index'
import { useGameTabsSwipe } from '@/Helpers/Systems/GameTabs/Index'
import { groupSortedItems } from '@/Helpers/Systems/Sorting/Index'

import { HeaderSearch } from '@/DesignSystem/HeaderSearch/Index'

import { DigimonArtwork } from '@/Components/Atoms/DigimonArtwork/Index'
import { ScreenCloseButton } from '@/Components/Atoms/ScreenCloseButton/Index'
import { ScrollArea } from '@/Components/Atoms/ScrollArea/Index'
import { ContentPanel } from '@/Components/Molecules/ContentPanel/Index'
import { EmptyState } from '@/Components/Molecules/EmptyState/Index'
import { ListViewControls } from '@/Components/Molecules/ListViewControls/Index'
import { SwipePages } from '@/Components/Molecules/SwipePages/Index'
import { TabBar } from '@/Components/Molecules/TabBar/Index'
import type { TabOption } from '@/Components/Molecules/TabBar/Index'
import { DataView } from '@/Components/Organisms/DataView/Index'
import { DigitamaCollectionList } from '@/Components/Organisms/DigitamaCollectionList/Index'
import { ListSortScreen } from '@/Components/Organisms/ListSortScreen/Index'
import { ScreenLayout } from '@/Components/Templates/ScreenLayout/Index'

export const DigimonCollectionScreen: FC = () => {
  const { digitamas } = usePlayerDigitamas()
  const screen = useDigimonCollectionScreen()
  const selectDigimon = useDigimonCollectionStore(
    (state) => state.selectDigimon
  )
  const openDetails = useGameNavigationStore((state) => state.openDetails)
  const tabs = getDigimonCollectionTabOptions(
    screen.collectionCount,
    digitamas.length
  )
  const sortOptions = getDigimonCollectionSortOptions()
  const swipe = useGameTabsSwipe({
    activeTab: screen.activeTab,
    tabValues: DIGIMON_COLLECTION_TAB_VALUES,
    onNavigate: screen.setActiveTab
  })

  if (!screen.isVisible) return null

  const groups = groupSortedItems(screen.visibleDigimons, (digimon) =>
    getDigimonCollectionSortGroupLabel(
      digimon,
      DIGIMON_SPECIES[digimon.speciesId],
      screen.sortMethod,
      getTextLocale()
    )
  )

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
            {tab === 'digimons' && (
              <HeaderSearch
                label={getTexts('GAME_COLLECTION_SEARCH_LABEL')}
                placeholder={getTexts('GAME_COLLECTION_SEARCH_PLACEHOLDER')}
                value={screen.searchTerm}
                clearLabel={getTexts('GAME_COLLECTION_CLEAR_SEARCH_LABEL')}
                onChange={screen.setSearchTerm}
              />
            )}
            <ScrollArea>
              {tab === 'digimons' ? (
                screen.visibleDigimons.length > 0 ? (
                  <DataView
                    groups={groups}
                    displayFormat={screen.displayFormat}
                    getPresentation={(digimon) => {
                      const species = DIGIMON_SPECIES[digimon.speciesId]

                      return {
                        ...getDigimonCollectionViewPresentation(
                          digimon,
                          species
                        ),
                        visual: (
                          <DigimonArtwork
                            className="data-view-entry-artwork"
                            src={species?.image}
                            alt=""
                            loading="lazy"
                            draggable={false}
                          />
                        )
                      }
                    }}
                    onSelect={(digimon) => {
                      selectDigimon(digimon.id)
                      openDetails('collection')
                    }}
                  />
                ) : (
                  <EmptyState
                    {...getDigimonCollectionEmptyState(screen.collectionCount)}
                  />
                )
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
