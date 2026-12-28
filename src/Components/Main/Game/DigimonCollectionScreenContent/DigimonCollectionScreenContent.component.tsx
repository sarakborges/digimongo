import { getTextLocale } from '@/Helpers/Language'
import {
  getDigimonCollectionEmptyState,
  getDigimonCollectionSortGroupLabel
} from '@/Helpers/Systems/Collection'

import { DigimonCollectionEntry } from '@/Components/Main/Game/DigimonCollectionEntry'
import { DigimonCollectionList } from '@/Components/Main/Game/DigimonCollectionList'
import type { DigimonCollectionScreenContentProps } from '@/Components/Main/Game/DigimonCollectionScreenContent/DigimonCollectionScreenContent.type'
import { DigimonCollectionSearch } from '@/Components/Main/Game/DigimonCollectionSearch'
import { DIGIMON_COLLECTION_TAB_VALUES } from '@/Components/Main/Game/DigimonCollectionTabs'
import { DigitamaCollectionList } from '@/Components/Main/Game/DigitamaCollectionList'
import { GameDataGrid } from '@/Components/Main/Game/GameDataGrid'
import { GameEmptyState } from '@/Components/Main/Game/GameEmptyState'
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
  const locale = getTextLocale()
  const emptyState = getDigimonCollectionEmptyState(collectionCount)
  const digimonContent =
    visibleDigimons.length === 0 ? (
      <GameEmptyState {...emptyState} />
    ) : displayFormat === 'table' ? (
      <GameDataGrid
        items={visibleDigimons}
        getGroupLabel={(digimon) =>
          getDigimonCollectionSortGroupLabel(
            digimon,
            speciesById[digimon.speciesId],
            sortMethod,
            locale
          )
        }
        getKey={(digimon) => digimon.id}
        renderItem={(digimon) => (
          <DigimonCollectionEntry
            digimon={digimon}
            species={speciesById[digimon.speciesId]}
            onSelect={onSelect}
          />
        )}
      />
    ) : (
      <DigimonCollectionList
        digimons={visibleDigimons}
        speciesById={speciesById}
        sortMethod={sortMethod}
        onSelect={onSelect}
      />
    )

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
              digimonContent
            ) : (
              <DigitamaCollectionList digitamas={digitamas} />
            )}
          </GameScreenScrollArea>
        </GameScreenContentPanel>
      )}
    />
  )
}
