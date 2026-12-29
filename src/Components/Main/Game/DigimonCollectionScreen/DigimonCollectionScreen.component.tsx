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

import { DigimonCollectionScreenControls } from '@/Components/Main/Game/DigimonCollectionScreenControls'
import { DigimonCollectionScreenContent } from '@/Components/Main/Game/DigimonCollectionScreenContent'
import { GameScreenBackButton } from '@/Components/Main/Game/GameScreenBackButton'
import * as CollectionTabs from '@/Components/Main/Game/DigimonCollectionTabs'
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
      <DigimonCollectionScreenContent
        activeTab={screen.activeTab}
        displayFormat={screen.displayFormat}
        collectionCount={collection.length}
        searchTerm={screen.searchTerm}
        visibleDigimons={screen.visibleDigimons}
        sortMethod={screen.sortMethod}
        digitamas={digitamas}
        speciesById={speciesById}
        pageStyle={swipe.pageStyle}
        interactionState={swipe.interactionState}
        targetIndex={swipe.targetIndex}
        onTransitionEnd={swipe.handleTransitionEnd}
        onSearchChange={screen.setSearchTerm}
        onSelect={onSelect}
      />
    </GameScreenLayout>
  )
}
