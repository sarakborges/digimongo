import type { FC } from 'react'
import { FaXmark } from 'react-icons/fa6'

import { Button } from '../../../../DesignSystem/Button'
import { getTexts } from '../../../../Helpers/Language'
import { useDigimonCollectionScreen } from '../../../../Helpers/Systems/Collection'
import { DigimonCollectionScreenContent } from '../DigimonCollectionScreenContent'
import { DigimonCollectionSortLayer } from '../DigimonCollectionSortLayer'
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
        hidden ? 'digimon-collection-screen-hidden' : ''
      ]
        .filter(Boolean)
        .join(' ')}
      aria-label={getTexts('GAME_COLLECTION_SCREEN_LABEL')}
      aria-hidden={hidden}
    >
      <Button
        type="button"
        className="game-control-button game-back-button"
        aria-label={getTexts('UI_BACK_TO_MENU')}
        title={getTexts('UI_BACK_TO_MENU')}
        onClick={onBack}
      >
        <FaXmark aria-hidden="true" />
      </Button>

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
