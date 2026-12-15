import type {
  CapturedDigimon,
  DigimonSpecies,
  PlayerDigitama
} from '../../../../Types'
import type { GameTabOption } from '../GameTabs'
import { DigimonCollectionGrid } from '../DigimonCollectionGrid'
import { DigimonCollectionSearch } from '../DigimonCollectionSearch'
import { DigimonCollectionTabs } from '../DigimonCollectionTabs'
import { DigitamaCollectionList } from '../DigitamaCollectionList'
import { GameTabsCarousel } from '../GameTabsCarousel'

import { getTexts } from '../../../../Helpers/Language'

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
  const tabs: GameTabOption<'digimons' | 'digitamas'>[] = [
    { value: 'digimons', label: getTexts('GAME_COLLECTION_TITLE') },
    {
      value: 'digitamas',
      label: getTexts('GAME_COLLECTION_DIGITAMAS_TITLE')
    }
  ]

  return (
    <>
      <DigimonCollectionTabs
        activeTab={activeTab}
        collectionCount={collectionCount}
        digitamaCount={digitamaCount}
        onChange={onTabChange}
      />

      <GameTabsCarousel
        activeTab={activeTab}
        tabs={tabs}
        ariaLabel={getTexts('GAME_COLLECTION_SCREEN_LABEL')}
        onChange={onTabChange}
        pageClassName="digimon-collection-screen-results game-screen-tab-panel"
        content={{
          digimons: (
            <>
              <DigimonCollectionSearch
                value={searchTerm}
                onChange={onSearchChange}
              />
              <DigimonCollectionGrid
                digimons={visibleDigimons}
                collectionCount={collectionCount}
                speciesById={speciesById}
                onSelect={onSelect}
              />
            </>
          ),
          digitamas: <DigitamaCollectionList digitamas={digitamas} />
        }}
      />
    </>
  )
}
