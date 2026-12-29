import { useMemo } from 'react'
import type { FC } from 'react'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.constants'

import { GameScreenLayout } from '@/Components/Main/Game/GameScreenLayout'
import { getTexts } from '@/Helpers/Language'
import {
  readPlayerCollection,
  useDigimonCollectionScreen
} from '@/Helpers/Systems/Collection'
import { useGameTabsSwipe } from '@/Helpers/Systems/GameTabs'
import { usePlayerDigitamas } from '@/Helpers/Systems/Digitamas'
import { usePlayerCloudState } from '@/Helpers/Systems/PlayerCloud'
import { usePlayerProfile } from '@/Helpers/Systems/Profile'

import { DigimonCollectionDigimonPage } from '@/Components/Main/Game/DigimonCollectionDigimonPage'
import { DigimonCollectionSearch } from '@/Components/Main/Game/DigimonCollectionSearch'
import { DigimonCollectionScreenControls } from '@/Components/Main/Game/DigimonCollectionScreenControls'
import { GameScreenBackButton } from '@/Components/Main/Game/GameScreenBackButton'
import * as CollectionTabs from '@/Components/Main/Game/DigimonCollectionTabs'
import { DigitamaCollectionList } from '@/Components/Main/Game/DigitamaCollectionList'
import { GameScreenContentPanel } from '@/Components/Main/Game/GameScreenContentPanel'
import { GameScreenScrollArea } from '@/Components/Main/Game/GameScreenScrollArea'
import { GameSwipePages } from '@/Components/Main/Game/GameSwipePages'
import type { DigimonCollectionScreenProps } from '@/Components/Main/Game/DigimonCollectionScreen/DigimonCollectionScreen.type'

export const DigimonCollectionScreen: FC<DigimonCollectionScreenProps> = ({
  hidden = false,
  onBack,
  onSelect,
  onVisibleDigimonIdsChange
}) => {
  const { data: storedCollection } = usePlayerCloudState(
    (state) => state.collection
  )
  const collection = useMemo(
    () => readPlayerCollection(storedCollection),
    [storedCollection]
  )
  const { digitamas } = usePlayerDigitamas()
  const { profile } = usePlayerProfile()
  const speciesById = DIGIMON_SPECIES
  const screen = useDigimonCollectionScreen({
    collection,
    speciesById,
    sortPreferences: profile?.digimonCollectionSort,
    onVisibleDigimonIdsChange
  })
  const swipe = useGameTabsSwipe({
    activeTab: screen.activeTab,
    tabValues: CollectionTabs.DIGIMON_COLLECTION_TAB_VALUES,
    onNavigate: screen.setActiveTab
  })

  if (hidden) return null

  return (
    <GameScreenLayout
      enterAnimation="slide-up"
      closeButton={
        <GameScreenBackButton
          ariaLabel={getTexts('UI_BACK_TO_MENU')}
          onClick={onBack}
        />
      }
      tabs={
        <CollectionTabs.DigimonCollectionTabs
          activeTab={screen.activeTab}
          collectionCount={collection.length}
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
      <GameSwipePages
        items={CollectionTabs.DIGIMON_COLLECTION_TAB_VALUES}
        activeIndex={CollectionTabs.DIGIMON_COLLECTION_TAB_VALUES.indexOf(
          screen.activeTab
        )}
        getKey={(item) => item}
        pageStyle={swipe.pageStyle}
        interactionState={swipe.interactionState}
        targetIndex={swipe.targetIndex}
        onTransitionEnd={swipe.handleTransitionEnd}
        renderPage={(tab) => (
          <GameScreenContentPanel role="tabpanel">
            {tab === 'digimons' && (
              <DigimonCollectionSearch
                value={screen.searchTerm}
                onChange={screen.setSearchTerm}
              />
            )}
            <GameScreenScrollArea>
              {tab === 'digimons' ? (
                <DigimonCollectionDigimonPage
                  collectionCount={collection.length}
                  displayFormat={screen.displayFormat}
                  visibleDigimons={screen.visibleDigimons}
                  sortMethod={screen.sortMethod}
                  onSelect={onSelect}
                />
              ) : (
                <DigitamaCollectionList digitamas={digitamas} />
              )}
            </GameScreenScrollArea>
          </GameScreenContentPanel>
        )}
      />
    </GameScreenLayout>
  )
}
