import { DigimonCollectionGrid } from '@/Components/Main/Game/DigimonCollectionGrid'
import type { DigimonCollectionScreenContentProps } from '@/Components/Main/Game/DigimonCollectionScreenContent/DigimonCollectionScreenContent.type'
import { DigimonCollectionSearch } from '@/Components/Main/Game/DigimonCollectionSearch'
import { DIGIMON_COLLECTION_TAB_VALUES } from '@/Components/Main/Game/DigimonCollectionTabs'
import { DigitamaCollectionList } from '@/Components/Main/Game/DigitamaCollectionList'
import { GameScreenContentPanel } from '@/Components/Main/Game/GameScreenContentPanel'
import { GameScreenScrollArea } from '@/Components/Main/Game/GameScreenScrollArea'
import { GameSwipePages } from '@/Components/Main/Game/GameSwipePages'

export function DigimonCollectionScreenContent({
  activeTab,
  displayFormat,
  collectionCount,
  searchTerm,
  visibleDigimons,
  sortMethod,
  digitamas,
  speciesById,
  pageStyle,
  interactionState,
  targetIndex,
  onTransitionEnd,
  onSearchChange,
  onSelect
}: DigimonCollectionScreenContentProps) {
  return (
    <GameSwipePages
      items={DIGIMON_COLLECTION_TAB_VALUES}
      activeIndex={DIGIMON_COLLECTION_TAB_VALUES.indexOf(activeTab)}
      getKey={(item) => item}
      pageStyle={pageStyle}
      interactionState={interactionState}
      targetIndex={targetIndex}
      onTransitionEnd={onTransitionEnd}
      renderPage={(tab) => (
        <GameScreenContentPanel role="tabpanel">
          {tab === 'digimons' && (
            <DigimonCollectionSearch
              value={searchTerm}
              onChange={onSearchChange}
            />
          )}
          <GameScreenScrollArea>
            {tab === 'digimons' ? (
              <DigimonCollectionGrid
                digimons={visibleDigimons}
                collectionCount={collectionCount}
                speciesById={speciesById}
                sortMethod={sortMethod}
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
