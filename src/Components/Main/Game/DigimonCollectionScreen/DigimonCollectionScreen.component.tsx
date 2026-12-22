import type { FC } from 'react'

import { GameScreenLayout } from '../GameScreenLayout'
import { getTexts } from '../../../../Helpers/Language'
import { useDigimonCollectionScreen } from '../../../../Helpers/Systems/Collection'
import { useGameTabsSwipe } from '../../../../Helpers/Systems/GameTabs'
import { DigimonCollectionScreenControls } from '../DigimonCollectionScreenControls'
import { DigimonCollectionScreenContent } from '../DigimonCollectionScreenContent'
import { GameScreenBackButton } from '../GameScreenBackButton'
import { DigimonCollectionTabs } from '../DigimonCollectionTabs'
import type { DigimonCollectionScreenProps } from './DigimonCollectionScreen.type'

import './DigimonCollectionScreen.style.css'

export const DigimonCollectionScreen: FC<DigimonCollectionScreenProps> = ({
  collection,
  digitamas,
  speciesById,
  hidden = false,
  sortPreferences,
  onBack,
  onSelect,
  onVisibleDigimonIdsChange,
  onSortPreferencesChange
}) => {
  const screen = useDigimonCollectionScreen({
    collection,
    speciesById,
    sortPreferences,
    onVisibleDigimonIdsChange,
    onSortPreferencesChange
  })
  const swipe = useGameTabsSwipe({
    activeTab: screen.activeTab,
    tabValues: ['digimons', 'digitamas'] as const,
    onNavigate: screen.setActiveTab
  })

  return (
    <GameScreenLayout
      className={[
        'digimon-collection-screen',
        'game-screen-surface',
        hidden ? 'digimon-collection-screen-hidden' : ''
      ]
        .filter(Boolean)
        .join(' ')}
      closeButton={
        <GameScreenBackButton
          ariaLabel={getTexts('UI_BACK_TO_MENU')}
          onClick={onBack}
        />
      }
      tabs={
        <DigimonCollectionTabs
          activeTab={screen.activeTab}
          collectionCount={collection.length}
          digitamaCount={digitamas.length}
          onChange={screen.setActiveTab}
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
      data-game-tabs-swipe
      onPointerDown={swipe.handlePointerDown}
      onPointerMove={swipe.handlePointerMove}
      onPointerUp={swipe.handlePointerUp}
      onPointerCancel={swipe.handlePointerCancel}
      aria-label={getTexts('GAME_COLLECTION_SCREEN_LABEL')}
      aria-hidden={hidden}
    >
      <DigimonCollectionScreenContent
        activeTab={screen.activeTab}
        displayFormat={screen.displayFormat}
        collectionCount={collection.length}
        digitamaCount={digitamas.length}
        searchTerm={screen.searchTerm}
        visibleDigimons={screen.visibleDigimons}
        digitamas={digitamas}
        speciesById={speciesById}
        pageStyle={swipe.pageStyle}
        interactionClass={swipe.interactionClass}
        onTransitionEnd={swipe.handleTransitionEnd}
        onTabChange={screen.setActiveTab}
        onSearchChange={screen.setSearchTerm}
        onSelect={onSelect}
      />

    </GameScreenLayout>
  )
}
