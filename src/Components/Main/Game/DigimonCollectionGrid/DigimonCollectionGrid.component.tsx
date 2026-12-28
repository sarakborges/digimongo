import { getTextLocale, getTexts } from '@/Helpers/Language'
import { getDigimonCollectionSortGroupLabel } from '@/Helpers/Systems/Collection'
import { groupSortedItems } from '@/Helpers/Systems/Sorting'

import { GameDataTable } from '@/DesignSystem/GameDataTable'

import { GameEmptyState } from '@/Components/Main/Game/GameEmptyState'
import type { DigimonCollectionGridProps } from '@/Components/Main/Game/DigimonCollectionGrid/DigimonCollectionGrid.type'
import { DigimonCollectionGridEntry } from '@/Components/Main/Game/DigimonCollectionGridEntry'
import { DigimonCollectionList } from '@/Components/Main/Game/DigimonCollectionList'
import { GameListGroups } from '@/Components/Main/Game/GameListGroups'

export function DigimonCollectionGrid({
  digimons,
  collectionCount,
  speciesById,
  sortMethod,
  onSelect,
  displayFormat
}: DigimonCollectionGridProps) {
  if (digimons.length === 0) {
    const hasNoResults = collectionCount > 0
    return (
      <GameEmptyState
        title={getTexts(
          hasNoResults
            ? 'GAME_COLLECTION_NO_RESULTS_TITLE'
            : 'GAME_COLLECTION_NO_DIGIMONS_TITLE'
        )}
        description={getTexts(
          hasNoResults
            ? 'GAME_COLLECTION_NO_RESULTS_DESCRIPTION'
            : 'GAME_COLLECTION_NO_DIGIMONS_DESCRIPTION'
        )}
        state={hasNoResults ? 'no-results' : 'empty'}
      />
    )
  }

  if (displayFormat === 'list') {
    return (
      <DigimonCollectionList
        digimons={digimons}
        speciesById={speciesById}
        sortMethod={sortMethod}
        onSelect={onSelect}
      />
    )
  }

  const groups = groupSortedItems(digimons, (digimon) =>
    getDigimonCollectionSortGroupLabel(
      digimon,
      speciesById[digimon.speciesId],
      sortMethod,
      getTextLocale()
    )
  )

  return (
    <GameListGroups
      groups={groups}
      renderItems={(items) => (
        <GameDataTable
          items={items}
          getKey={(digimon) => digimon.id}
          renderItem={(digimon) => (
            <DigimonCollectionGridEntry
              digimon={digimon}
              species={speciesById[digimon.speciesId]}
              onSelect={onSelect}
            />
          )}
        />
      )}
    />
  )
}
