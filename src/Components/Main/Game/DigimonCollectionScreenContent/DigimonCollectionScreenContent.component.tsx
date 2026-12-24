import type { DigimonCollectionScreenContentProps } from './DigimonCollectionScreenContent.type'
import { DigimonCollectionGrid } from '../DigimonCollectionGrid'
import { DigimonCollectionSearch } from '../DigimonCollectionSearch'
import { DIGIMON_COLLECTION_TAB_VALUES } from '../DigimonCollectionTabs'
import { DigitamaCollectionList } from '../DigitamaCollectionList'
import { GameScreenContentPanel } from '../GameScreenContentPanel'
import { GameScreenScrollArea } from '../GameScreenScrollArea'
import { GameTabsSwipePages } from '../GameTabs'

export function DigimonCollectionScreenContent({
  activeTab,
  displayFormat,
  collectionCount,
  searchTerm,
  visibleDigimons,
  digitamas,
  speciesById,
  pageStyle,
  interactionState,
  onTransitionEnd,
  onSearchChange,
  onSelect
}: DigimonCollectionScreenContentProps) {
  return (
    <GameTabsSwipePages
      activeTab={activeTab}
      tabValues={DIGIMON_COLLECTION_TAB_VALUES}
      pageStyle={pageStyle}
      interactionState={interactionState}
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
            variant="collection-results"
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
