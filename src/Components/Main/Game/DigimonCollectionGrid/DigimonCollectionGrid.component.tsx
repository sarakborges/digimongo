import { getDigimonCp, getDigimonDisplayName } from '@/Helpers/Digimon'
import { getTextLocale } from '@/Helpers/Language'
import { getDigimonCollectionSortGroupLabel } from '@/Helpers/Systems/Collection'
import { groupSortedItems } from '@/Helpers/Systems/Sorting'
import { getTexts } from '@/Helpers/Language'

import { GameDataTable } from '@/DesignSystem/GameDataTable'
import { GameDataTableEntry } from '@/DesignSystem/GameDataTableEntry'

import { DigimonArtwork } from '@/Components/Main/Game/DigimonArtwork'
import { GameListGroup } from '@/Components/Main/Game/GameListGroup'
import { DigimonCollectionEmptyState } from '@/Components/Main/Game/DigimonCollectionEmptyState'
import '@/Components/Main/Game/DigimonCollectionGrid/DigimonCollectionGrid.style.css'
import type { DigimonCollectionGridProps } from '@/Components/Main/Game/DigimonCollectionGrid/DigimonCollectionGrid.type'
import { DigimonCollectionList } from '@/Components/Main/Game/DigimonCollectionList'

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
      <DigimonCollectionEmptyState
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
        noResults={hasNoResults}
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
    <>
      {groups.map(({ label, items }) => (
        <GameListGroup key={label} label={label}>
          <GameDataTable
            items={items}
            getKey={(digimon) => digimon.id}
            renderItem={(digimon) => {
              const species = speciesById[digimon.speciesId]
              const cp = getDigimonCp(species, digimon)
              const displayName = getDigimonDisplayName(digimon, species)

              return (
                <GameDataTableEntry
                  visual={
                    <DigimonArtwork
                      className="digimon-collection-grid-artwork"
                      src={species?.image}
                      alt=""
                      loading="lazy"
                      draggable={false}
                    />
                  }
                  title={displayName}
                  meta={`${getTexts('DIGIMON_CP_LABEL')} ${cp ?? '—'}`}
                  ariaLabel={
                    cp === null
                      ? getTexts('GAME_COLLECTION_ENTRY_CP_UNAVAILABLE_LABEL', {
                          '{{NAME}}': displayName
                        })
                      : getTexts('GAME_COLLECTION_ENTRY_CP_LABEL', {
                          '{{NAME}}': displayName,
                          '{{CP}}': String(cp)
                        })
                  }
                  metaPosition="before-artwork"
                  artworkEffect="glow"
                  onClick={() => onSelect(digimon)}
                />
              )
            }}
          />
        </GameListGroup>
      ))}
    </>
  )
}
