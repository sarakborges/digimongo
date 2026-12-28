import { getTextLocale } from '@/Helpers/Language'
import {
  getDigimonCollectionEmptyState,
  getDigimonCollectionSortGroupLabel,
  getDigimonCollectionViewPresentation
} from '@/Helpers/Systems/Collection'

import { DigimonArtwork } from '@/Components/Main/Game/DigimonArtwork'
import type { DigimonCollectionScreenContentProps } from '@/Components/Main/Game/DigimonCollectionScreenContent/DigimonCollectionScreenContent.type'
import { DigimonCollectionSearch } from '@/Components/Main/Game/DigimonCollectionSearch'
import { DIGIMON_COLLECTION_TAB_VALUES } from '@/Components/Main/Game/DigimonCollectionTabs'
import { DigitamaCollectionList } from '@/Components/Main/Game/DigitamaCollectionList'
import { GameDataView } from '@/Components/Main/Game/GameDataView'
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
  const digimonContent =
    visibleDigimons.length === 0 ? (
      <GameEmptyState {...getDigimonCollectionEmptyState(collectionCount)} />
    ) : (
      <GameDataView
        items={visibleDigimons}
        displayFormat={displayFormat}
        getGroupLabel={(digimon) =>
          getDigimonCollectionSortGroupLabel(
            digimon,
            speciesById[digimon.speciesId],
            sortMethod,
            getTextLocale()
          )
        }
        getKey={(digimon) => digimon.id}
        getPresentation={(digimon) => {
          const species = speciesById[digimon.speciesId]

          return {
            ...getDigimonCollectionViewPresentation(digimon, species),
            visual: (
              <DigimonArtwork
                className="game-data-view-entry-artwork"
                src={species?.image}
                alt=""
                loading="lazy"
                draggable={false}
              />
            )
          }
        }}
        onSelect={onSelect}
        fill={displayFormat === 'list'}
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
