import type { FC } from 'react'
import { getTexts } from '../../../../Helpers/Language'
import { useDigimonCollectionScreen } from '../../../../Helpers/Systems/Collection'
import { useGameTabsSwipe } from '../../../../Helpers/Systems/GameTabs'
import { DigimonCollectionDisplayTrigger } from '../DigimonCollectionDisplayTrigger'
import { DigimonCollectionScreenContent } from '../DigimonCollectionScreenContent'
import { DigimonCollectionSortLayer } from '../DigimonCollectionSortLayer'
import { GameScreenBackButton } from '../GameScreenBackButton'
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
    <section
      className={[
        'digimon-collection-screen',
        'game-screen-surface',
        hidden ? 'digimon-collection-screen-hidden' : ''
      ]
        .filter(Boolean)
        .join(' ')}
      data-game-tabs-swipe
      onPointerDown={swipe.handlePointerDown}
      onPointerMove={swipe.handlePointerMove}
      onPointerUp={swipe.handlePointerUp}
      onPointerCancel={swipe.handlePointerCancel}
      aria-label={getTexts('GAME_COLLECTION_SCREEN_LABEL')}
      aria-hidden={hidden}
    >
      <GameScreenBackButton
        ariaLabel={getTexts('UI_BACK_TO_MENU')}
        onClick={onBack}
      />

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

      {screen.activeTab === 'digimons' && (
        <>
          <DigimonCollectionDisplayTrigger
            format={screen.displayFormat}
            onToggle={screen.toggleDisplayFormat}
          />
          <DigimonCollectionSortLayer
          open={screen.sortMenuOpen}
          closing={screen.sortMenuClosing}
          menuRef={screen.sortMenuRef}
          method={screen.sortMethod}
          direction={screen.sortDirection}
          methodLabel={screen.sortLabel}
          directionLabel={screen.sortDirectionLabel}
          onMethodChange={screen.handleSortMethodChange}
          onAnimationEnd={screen.handleSortMenuAnimationEnd}
          onOpen={() => {
            screen.setSortMenuClosing(false)
            screen.setSortMenuOpen(true)
          }}
          onClose={() => screen.setSortMenuClosing(true)}
          />
        </>
      )}
    </section>
  )
}
