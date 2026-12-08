import type { FC } from 'react'
import { FaXmark } from 'react-icons/fa6'

import { Button } from '../../../../DesignSystem/Button'
import type {
  CapturedDigimon,
  DigimonCollectionSort,
  DigimonSpecies,
  PlayerDigitama
} from '../../../../Types'
import { getTexts } from '../../../../Helpers/Language'
import { useDigimonCollectionScreen } from '../../../../Helpers/Systems/Collection'
import { DigitamaCollectionList } from '../DigitamaCollectionList'
import { DigimonCollectionGrid } from '../DigimonCollectionGrid'
import { DigimonCollectionSearch } from '../DigimonCollectionSearch'
import { DigimonCollectionSortMenu } from '../DigimonCollectionSortMenu'
import { DigimonCollectionSortTrigger } from '../DigimonCollectionSortTrigger'
import { DigimonCollectionTabs } from '../DigimonCollectionTabs'

import './DigimonCollectionScreen.style.css'

type DigimonCollectionScreenProps = {
  collection: CapturedDigimon[]
  digitamas: PlayerDigitama[]
  speciesById: Record<string, DigimonSpecies>
  hidden?: boolean
  sortPreferences?: DigimonCollectionSort
  onBack: () => void
  onSelect: (digimon: CapturedDigimon) => void
  onVisibleDigimonIdsChange: (ids: string[]) => void
  onSortPreferencesChange: (preferences: DigimonCollectionSort) => void
}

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
  const {
    searchTerm,
    setSearchTerm,
    activeTab,
    setActiveTab,
    sortMethod,
    sortDirection,
    sortMenuOpen,
    sortMenuClosing,
    sortMenuRef,
    visibleDigimons,
    sortLabel,
    sortDirectionLabel,
    handleSortMethodChange,
    handleSortMenuAnimationEnd,
    setSortMenuOpen,
    setSortMenuClosing
  } = useDigimonCollectionScreen({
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

      <DigimonCollectionTabs
        activeTab={activeTab}
        collectionCount={collection.length}
        digitamaCount={digitamas.length}
        onChange={setActiveTab}
      />

      {activeTab === 'digimons' && (
        <DigimonCollectionSearch value={searchTerm} onChange={setSearchTerm} />
      )}

      <div
        key={activeTab}
        className="digimon-collection-screen-results game-screen-tab-panel"
      >
        {activeTab === 'digimons' ? (
          <DigimonCollectionGrid
            digimons={visibleDigimons}
            collectionCount={collection.length}
            speciesById={speciesById}
            onSelect={onSelect}
          />
        ) : (
          <DigitamaCollectionList digitamas={digitamas} />
        )}
      </div>

      {activeTab === 'digimons' && (
        <div className="digimon-collection-screen-sort" ref={sortMenuRef}>
          {sortMenuOpen ? (
            <DigimonCollectionSortMenu
              sortMethod={sortMethod}
              sortDirection={sortDirection}
              sortDirectionLabel={sortDirectionLabel}
              closing={sortMenuClosing}
              onSelect={handleSortMethodChange}
              onClose={() => setSortMenuClosing(true)}
              onAnimationEnd={handleSortMenuAnimationEnd}
            />
          ) : (
            <DigimonCollectionSortTrigger
              sortMethod={sortMethod}
              sortDirection={sortDirection}
              sortLabel={sortLabel}
              sortDirectionLabel={sortDirectionLabel}
              onClick={() => {
                setSortMenuClosing(false)
                setSortMenuOpen(true)
              }}
            />
          )}
        </div>
      )}
    </section>
  )
}
