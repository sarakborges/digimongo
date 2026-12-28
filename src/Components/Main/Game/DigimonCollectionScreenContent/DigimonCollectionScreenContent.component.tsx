import { getDigimonCp, getDigimonDisplayName } from '@/Helpers/Digimon'
import { getTextLocale, getTexts } from '@/Helpers/Language'
import { getDigimonCollectionSortGroupLabel } from '@/Helpers/Systems/Collection'

import { GameDataTableEntry } from '@/DesignSystem/GameDataTableEntry'

import type { DigimonCollectionScreenContentProps } from '@/Components/Main/Game/DigimonCollectionScreenContent/DigimonCollectionScreenContent.type'
import { DigimonArtwork } from '@/Components/Main/Game/DigimonArtwork'
import { DigimonCollectionList } from '@/Components/Main/Game/DigimonCollectionList'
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
  const hasNoResults = collectionCount > 0
  const digimonContent =
    visibleDigimons.length === 0 ? (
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
        renderItem={(digimon) => {
          const species = speciesById[digimon.speciesId]
          const cp = getDigimonCp(species, digimon)
          const displayName = getDigimonDisplayName(digimon, species)

          return (
            <GameDataTableEntry
              visual={
                <DigimonArtwork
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
