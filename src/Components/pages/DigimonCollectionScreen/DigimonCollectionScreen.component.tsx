import type { FC } from 'react'

import { useDigimonCollectionStore } from '@/stores/digimonCollection.store'

import { DIGIMON_COLLECTION_TAB_VALUES } from '@/Constants/DigimonCollection.constants'
import { getTexts } from '@/Helpers/Language'
import { useDigimonCollectionScreen } from '@/Helpers/Systems/Collection'
import { usePlayerDigitamas } from '@/Helpers/Systems/Digitamas'
import { useGameTabsSwipe } from '@/Helpers/Systems/GameTabs'
import { useGameNavigation } from '@/Helpers/Systems/Navigation'

import { ScreenLayout } from '@/Components/templates/ScreenLayout'

import { ScreenCloseButton } from '@/Components/atoms/ScreenCloseButton'
import { ContentPanel } from '@/Components/molecules/ContentPanel'
import { DigimonCollectionSearch } from '@/Components/molecules/DigimonCollectionSearch'
import { DigimonCollectionTabs } from '@/Components/molecules/DigimonCollectionTabs'
import { ScrollArea } from '@/Components/atoms/ScrollArea'
import { SwipePages } from '@/Components/molecules/SwipePages'
import { DigimonCollectionDigimonPage } from '@/Components/organisms/DigimonCollectionDigimonPage'
import { DigimonCollectionScreenControls } from '@/Components/organisms/DigimonCollectionScreenControls'
import { DigitamaCollectionList } from '@/Components/organisms/DigitamaCollectionList'
import type { DigimonCollectionScreenProps } from '@/Components/pages/DigimonCollectionScreen/DigimonCollectionScreen.type'

export const DigimonCollectionScreen: FC<DigimonCollectionScreenProps> = ({
  hidden = false
}) => {
  const { digitamas } = usePlayerDigitamas()
  const screen = useDigimonCollectionScreen()
  const selectDigimon = useDigimonCollectionStore(
    (state) => state.selectDigimon
  )
  const navigation = useGameNavigation()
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
          onClick={navigation.handleBackToMenu}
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
          <DigimonCollectionScreenControls
            format={screen.displayFormat}
            sortMethod={screen.sortMethod}
            sortDirection={screen.sortDirection}
            onFormatChange={screen.setDisplayFormat}
            onSortChange={screen.handleSortMethodChange}
          />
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
                    navigation.openDetails('collection')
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
