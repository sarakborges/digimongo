import type { CapturedDigimonListProps } from './CapturedDigimonList.Type'

import { useDigimonCollectionStore } from '@/Stores/DigimonCollection.Store'
import { useGameNavigationStore } from '@/Stores/GameNavigation.Store'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.Constants'

import { getTexts } from '@/Helpers/Language/Index'
import {
  getDigimonCollectionEmptyState,
  getDigimonCollectionViewPresentation
} from '@/Helpers/Systems/Collection/Index'

import { HeaderSearch } from '@/DesignSystem/HeaderSearch/Index'

import { DigimonArtwork } from '@/Components/Atoms/DigimonArtwork/Index'
import { ScrollArea } from '@/Components/Atoms/ScrollArea/Index'
import { EmptyState } from '@/Components/Molecules/EmptyState/Index'
import { DataView } from '@/Components/Organisms/DataView/Index'

export function CapturedDigimonList({
  groups,
  displayFormat,
  searchTerm,
  collectionCount,
  onSearchChange
}: CapturedDigimonListProps) {
  const selectDigimon = useDigimonCollectionStore(
    (state) => state.selectDigimon
  )
  const openDetails = useGameNavigationStore((state) => state.openDetails)

  return (
    <>
      <HeaderSearch
        label={getTexts('GAME_COLLECTION_SEARCH_LABEL')}
        placeholder={getTexts('GAME_COLLECTION_SEARCH_PLACEHOLDER')}
        value={searchTerm}
        clearLabel={getTexts('GAME_COLLECTION_CLEAR_SEARCH_LABEL')}
        onChange={onSearchChange}
      />
      <ScrollArea>
        {groups.length > 0 ? (
          <DataView
            groups={groups}
            displayFormat={displayFormat}
            getPresentation={(digimon) => {
              const species = DIGIMON_SPECIES[digimon.speciesId]

              return {
                ...getDigimonCollectionViewPresentation(digimon, species),
                visual: (
                  <DigimonArtwork
                    className="data-view-entry-artwork"
                    src={species?.image}
                    alt=""
                    loading="lazy"
                    draggable={false}
                  />
                )
              }
            }}
            onSelect={(digimon) => {
              selectDigimon(digimon.id)
              openDetails('collection')
            }}
          />
        ) : (
          <EmptyState {...getDigimonCollectionEmptyState(collectionCount)} />
        )}
      </ScrollArea>
    </>
  )
}
