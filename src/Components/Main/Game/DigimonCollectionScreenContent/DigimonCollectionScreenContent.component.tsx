import type { CSSProperties, TransitionEventHandler } from 'react'

import type {
  CapturedDigimon,
  DigimonSpecies,
  PlayerDigitama
} from '../../../../Types'
import { DigimonCollectionGrid } from '../DigimonCollectionGrid'
import { DigimonCollectionSearch } from '../DigimonCollectionSearch'
import { DIGIMON_COLLECTION_TAB_VALUES } from '../DigimonCollectionTabs'
import { DigitamaCollectionList } from '../DigitamaCollectionList'
import { GameScreenContentPanel } from '../GameScreenContentPanel'
import { GameScreenScrollArea } from '../GameScreenScrollArea'
import { GameTabsSwipePages } from '../GameTabs'

import './DigimonCollectionScreenContent.style.css'

type DigimonCollectionScreenContentProps = {
  activeTab: 'digimons' | 'digitamas'
  displayFormat: 'table' | 'list'
  collectionCount: number
  searchTerm: string
  visibleDigimons: CapturedDigimon[]
  digitamas: PlayerDigitama[]
  speciesById: Record<string, DigimonSpecies>
  pageStyle: CSSProperties
  interactionClass: string
  onTransitionEnd: TransitionEventHandler<HTMLDivElement>
  onSearchChange: (value: string) => void
  onSelect: (digimon: CapturedDigimon) => void
}

export function DigimonCollectionScreenContent({
  activeTab,
  displayFormat,
  collectionCount,
  searchTerm,
  visibleDigimons,
  digitamas,
  speciesById,
  pageStyle,
  interactionClass,
  onTransitionEnd,
  onSearchChange,
  onSelect
}: DigimonCollectionScreenContentProps) {
  return (
    <GameTabsSwipePages
      activeTab={activeTab}
      tabValues={DIGIMON_COLLECTION_TAB_VALUES}
      pageStyle={pageStyle}
      interactionClass={interactionClass}
      onTransitionEnd={onTransitionEnd}
      renderTab={(tab) => (
        <GameScreenContentPanel role="tabpanel">
          {tab === 'digimons' && (
            <DigimonCollectionSearch
              value={searchTerm}
              onChange={onSearchChange}
            />
          )}
          <GameScreenScrollArea
            className="digimon-collection-screen-results"
            gutter="wide"
          >
            {tab === 'digimons' ? (
              <DigimonCollectionGrid
                digimons={visibleDigimons}
                collectionCount={collectionCount}
                speciesById={speciesById}
                onSelect={onSelect}
                displayFormat={displayFormat}
              />
            ) : (
              <DigitamaCollectionList digitamas={digitamas} />
            )}
          </GameScreenScrollArea>
        </GameScreenContentPanel>
      )}
    />
  )
}
