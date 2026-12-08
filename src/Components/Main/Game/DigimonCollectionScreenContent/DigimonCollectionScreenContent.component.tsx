import type {
  CapturedDigimon,
  DigimonSpecies,
  PlayerDigitama
} from '../../../../Types'
import { DigitamaCollectionList } from '../DigitamaCollectionList'
import { DigimonCollectionGrid } from '../DigimonCollectionGrid'
import { DigimonCollectionSearch } from '../DigimonCollectionSearch'
import { DigimonCollectionTabs } from '../DigimonCollectionTabs'

import './DigimonCollectionScreenContent.style.css'

type DigimonCollectionScreenContentProps = {
  activeTab: 'digimons' | 'digitamas'
  collectionCount: number
  digitamaCount: number
  searchTerm: string
  visibleDigimons: CapturedDigimon[]
  digitamas: PlayerDigitama[]
  speciesById: Record<string, DigimonSpecies>
  onTabChange: (tab: 'digimons' | 'digitamas') => void
  onSearchChange: (value: string) => void
  onSelect: (digimon: CapturedDigimon) => void
}

export function DigimonCollectionScreenContent({
  activeTab,
  collectionCount,
  digitamaCount,
  searchTerm,
  visibleDigimons,
  digitamas,
  speciesById,
  onTabChange,
  onSearchChange,
  onSelect
}: DigimonCollectionScreenContentProps) {
  return (
    <>
      <DigimonCollectionTabs
        activeTab={activeTab}
        collectionCount={collectionCount}
        digitamaCount={digitamaCount}
        onChange={onTabChange}
      />

      {activeTab === 'digimons' && (
        <DigimonCollectionSearch value={searchTerm} onChange={onSearchChange} />
      )}

      <div
        key={activeTab}
        className="digimon-collection-screen-results game-screen-tab-panel"
      >
        {activeTab === 'digimons' ? (
          <DigimonCollectionGrid
            digimons={visibleDigimons}
            collectionCount={collectionCount}
            speciesById={speciesById}
            onSelect={onSelect}
          />
        ) : (
          <DigitamaCollectionList digitamas={digitamas} />
        )}
      </div>
    </>
  )
}
