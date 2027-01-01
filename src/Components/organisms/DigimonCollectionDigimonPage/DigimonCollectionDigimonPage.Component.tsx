import { useDigimonCollectionStore } from '@/stores/digimonCollection.store'
import { useGameNavigationStore } from '@/stores/gameNavigation.store'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.constants'

import { getTextLocale } from '@/Helpers/Language'
import {
  getDigimonCollectionEmptyState,
  getDigimonCollectionSortGroupLabel,
  getDigimonCollectionViewPresentation
} from '@/Helpers/Systems/Collection/Index'
import { groupSortedItems } from '@/Helpers/Systems/Sorting'

import { DigimonArtwork } from '@/Components/atoms/DigimonArtwork/Index'
import type { DigimonCollectionDigimonPageProps } from '@/Components/organisms/DigimonCollectionDigimonPage/DigimonCollectionDigimonPage.Type'
import { DataView } from '@/Components/organisms/DataView/Index'
import { EmptyState } from '@/Components/molecules/EmptyState/Index'

export function DigimonCollectionDigimonPage({
  collectionCount,
  visibleDigimons,
  sortMethod
}: DigimonCollectionDigimonPageProps) {
  const selectDigimon = useDigimonCollectionStore((state) => state.selectDigimon)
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
