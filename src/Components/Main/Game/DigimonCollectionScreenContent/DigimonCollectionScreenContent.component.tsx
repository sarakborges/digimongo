import type { CSSProperties, TransitionEventHandler } from 'react'

import type {
  CapturedDigimon,
  DigimonSpecies,
  PlayerDigitama
} from '../../../../Types'
import { DigimonCollectionGrid } from '../DigimonCollectionGrid'
import { DigimonCollectionSearch } from '../DigimonCollectionSearch'
import { DigimonCollectionTabs } from '../DigimonCollectionTabs'
import { DigitamaCollectionList } from '../DigitamaCollectionList'
import { GameScreenScrollArea } from '../GameScreenScrollArea'
import { GameTabsSwipePages } from '../GameTabs'

import './DigimonCollectionScreenContent.style.css'

const collectionTabValues = ['digimons', 'digitamas'] as const

type DigimonCollectionScreenContentProps = {
  activeTab: 'digimons' | 'digitamas'
  displayFormat: 'table' | 'list'
  collectionCount: number
  digitamaCount: number
  searchTerm: string
  visibleDigimons: CapturedDigimon[]
  digitamas: PlayerDigitama[]
  speciesById: Record<string, DigimonSpecies>
  pageStyle: CSSProperties
  interactionClass: string
  onTransitionEnd: TransitionEventHandler<HTMLDivElement>
  onTabChange: (tab: 'digimons' | 'digitamas') => void
  onSearchChange: (value: string) => void
  onSelect: (digimon: CapturedDigimon) => void
}

export function DigimonCollectionScreenContent({
  activeTab,
  displayFormat,
  collectionCount,
  digitamaCount,
  searchTerm,
  visibleDigimons,
  digitamas,
  speciesById,
  pageStyle,
  interactionClass,
  onTransitionEnd,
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
      <GameTabsSwipePages
        activeTab={activeTab}
        tabValues={collectionTabValues}
        pageStyle={pageStyle}
        interactionClass={interactionClass}
        onTransitionEnd={onTransitionEnd}
        renderTab={(tab) => (
          <div className="digimon-collection-tab-page">
            {tab === 'digimons' && (
              <DigimonCollectionSearch
                value={searchTerm}
                onChange={onSearchChange}
              />
            )}
            <GameScreenScrollArea
              className="digimon-collection-screen-results game-screen-tab-panel"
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
          </div>
        )}
      />
    </>
  )
}
