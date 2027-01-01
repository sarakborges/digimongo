import { getDigimonStageIndex } from './GetDigimonStageIndex.Helper'

import type {
  CapturedDigimon,
  DigimonCollectionSortMethod,
  SortDirection
} from '@/Types/Index'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.Constants'

import { getDigimonCp, getDigimonDisplayName } from '@/Helpers/Digimon/Index'

export function getVisibleDigimons(
  collection: CapturedDigimon[],
  searchTerm: string,
  locale: string,
  sortMethod: DigimonCollectionSortMethod,
  sortDirection: SortDirection
): CapturedDigimon[] {
  const normalizedSearch = searchTerm.trim().toLocaleLowerCase(locale)

  return collection
    .filter((digimon) => {
      if (!normalizedSearch) return true

      const species = DIGIMON_SPECIES[digimon.speciesId]
      const displayName = getDigimonDisplayName(digimon, species)
      const speciesName = species?.name ?? digimon.name

      return (
        displayName.toLocaleLowerCase(locale).includes(normalizedSearch) ||
        speciesName.toLocaleLowerCase(locale).includes(normalizedSearch)
      )
    })
    .sort((left, right) => {
      let comparison = 0

      switch (sortMethod) {
        case 'recent':
          comparison = left.capturedAt - right.capturedAt
          break
        case 'name':
          comparison = getDigimonDisplayName(
            left,
            DIGIMON_SPECIES[left.speciesId]
          ).localeCompare(
            getDigimonDisplayName(right, DIGIMON_SPECIES[right.speciesId]),
            locale,
            { numeric: true, sensitivity: 'base' }
          )
          break
        case 'stage':
          comparison =
            getDigimonStageIndex(DIGIMON_SPECIES[left.speciesId]?.stage) -
            getDigimonStageIndex(DIGIMON_SPECIES[right.speciesId]?.stage)
          break
        case 'cp': {
          const leftCp = getDigimonCp(DIGIMON_SPECIES[left.speciesId], left)
          const rightCp = getDigimonCp(
            DIGIMON_SPECIES[right.speciesId],
            right
          )

          if ((leftCp === null) !== (rightCp === null)) {
            return leftCp === null ? 1 : -1
          }

          comparison = (leftCp ?? 0) - (rightCp ?? 0)
          break
        }
      }

      if (comparison === 0 && sortMethod !== 'recent') {
        return right.capturedAt - left.capturedAt
      }

      return sortDirection === 'ascending' ? comparison : -comparison
    })
}
