import { DIGIMON_SPECIES } from '@/Constants/Digimon.constants'

import { getTextLocale } from '@/Helpers/Language'
import {
  getDigimonCollectionEmptyState,
  getDigimonCollectionSortGroupLabel,
  getDigimonCollectionViewPresentation
} from '@/Helpers/Systems/Collection'

import { DigimonArtwork } from '@/Components/Main/Game/DigimonArtwork'
import type { DigimonCollectionDigimonPageProps } from '@/Components/Main/Game/DigimonCollectionDigimonPage/DigimonCollectionDigimonPage.type'
import { GameDataView } from '@/Components/Main/Game/GameDataView'
import { GameEmptyState } from '@/Components/Main/Game/GameEmptyState'

export function DigimonCollectionDigimonPage({
  collectionCount,
  displayFormat,
  visibleDigimons,
  sortMethod,
  onSelect
}: DigimonCollectionDigimonPageProps) {
  if (visibleDigimons.length === 0) {
    return <GameEmptyState {...getDigimonCollectionEmptyState(collectionCount)} />
  }

  return (
    <GameDataView
      items={visibleDigimons}
      displayFormat={displayFormat}
      getGroupLabel={(digimon) =>
        getDigimonCollectionSortGroupLabel(
          digimon,
          DIGIMON_SPECIES[digimon.speciesId],
          sortMethod,
          getTextLocale()
        )
      }
      getKey={(digimon) => digimon.id}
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
      fill={displayFormat === 'list'}
    />
  )
}
