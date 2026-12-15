import type { FC } from 'react'
import { getTexts } from '../../../../Helpers/Language'
import { useDigimonCollectionScreen } from '../../../../Helpers/Systems/Collection'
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

  return (
    <section
      className={[
        'digimon-collection-screen',
        'game-screen-surface',
        'game-tabs-swipe-surface',
        hidden ? 'digimon-collection-screen-hidden' : ''
      ]
        .filter(Boolean)
        .join(' ')}
      data-game-tabs-swipe
      aria-label={getTexts('GAME_COLLECTION_SCREEN_LABEL')}
      aria-hidden={hidden}
    >
      <GameScreenBackButton
        ariaLabel={getTexts('UI_BACK_TO_MENU')}
        onClick={onBack}
      />

      <DigimonCollectionScreenContent
        activeTab={screen.activeTab}
        collectionCount={collection.length}
        digitamaCount={digitamas.length}
        searchTerm={screen.searchTerm}
        visibleDigimons={screen.visibleDigimons}
        digitamas={digitamas}
        speciesById={speciesById}
        onTabChange={screen.setActiveTab}
        onSearchChange={screen.setSearchTerm}
        onSelect={onSelect}
      />

      {screen.activeTab === 'digimons' && (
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
      )}
    </section>
  )
}
