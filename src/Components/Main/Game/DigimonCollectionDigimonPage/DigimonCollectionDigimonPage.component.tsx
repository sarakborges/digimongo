import { DIGIMON_SPECIES } from '@/Constants/Digimon.constants'

import { getTextLocale } from '@/Helpers/Language'
import {
  getDigimonCollectionEmptyState,
  getDigimonCollectionSortGroupLabel,
  getDigimonCollectionViewPresentation
} from '@/Helpers/Systems/Collection'
import { groupSortedItems } from '@/Helpers/Systems/Sorting'

import { DigimonArtwork } from '@/Components/Main/Game/DigimonArtwork'
import type { DigimonCollectionDigimonPageProps } from '@/Components/Main/Game/DigimonCollectionDigimonPage/DigimonCollectionDigimonPage.type'
import { GameDataView } from '@/Components/Main/Game/GameDataView'
import { EmptyState } from '@/Components/Main/Game/EmptyState'

export function DigimonCollectionDigimonPage({
  collectionCount,
  displayFormat,
  visibleDigimons,
  sortMethod,
  onSelect
}: DigimonCollectionDigimonPageProps) {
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
    <GameDataView
      groups={groups}
      displayFormat={displayFormat}
      getPresentation={(digimon) => {
        const species = DIGIMON_SPECIES[digimon.speciesId]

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
    />
  )
}
