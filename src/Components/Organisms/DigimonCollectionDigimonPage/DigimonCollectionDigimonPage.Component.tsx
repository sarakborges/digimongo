import type { DigimonCollectionDigimonPageProps } from './DigimonCollectionDigimonPage.Type'
import { useDigimonCollectionStore } from '@/Stores/DigimonCollection.Store'
import { useGameNavigationStore } from '@/Stores/GameNavigation.Store'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.Constants'

import { getTextLocale } from '@/Helpers/Language/Index'
import {
  getDigimonCollectionEmptyState,
  getDigimonCollectionSortGroupLabel,
  getDigimonCollectionViewPresentation
} from '@/Helpers/Systems/Collection/Index'
import { groupSortedItems } from '@/Helpers/Systems/Sorting/Index'

import { DigimonArtwork } from '@/Components/Atoms/DigimonArtwork/Index'
import { EmptyState } from '@/Components/Molecules/EmptyState/Index'
import { DataView } from '@/Components/Organisms/DataView/Index'

export function DigimonCollectionDigimonPage({
  collectionCount,
  visibleDigimons,
  sortMethod
}: DigimonCollectionDigimonPageProps) {
  const selectDigimon = useDigimonCollectionStore(
    (state) => state.selectDigimon
  )
  const displayFormat = useDigimonCollectionStore(
    (state) => state.displayFormat
  )
  const openDetails = useGameNavigationStore((state) => state.openDetails)
  if (visibleDigimons.length === 0) {
    return <EmptyState {...getDigimonCollectionEmptyState(collectionCount)} />
  }

  const locale = getTextLocale()
  const groups = groupSortedItems(visibleDigimons, (digimon) =>
    getDigimonCollectionSortGroupLabel(
      digimon,
      DIGIMON_SPECIES[digimon.speciesId],
      sortMethod,
      locale
    )
  )

  return (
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
  )
}
