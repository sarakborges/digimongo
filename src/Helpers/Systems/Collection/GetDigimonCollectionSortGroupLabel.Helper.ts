import type {
  CapturedDigimon,
  DigimonCollectionSortMethod,
  DigimonSpecies
} from '@/Types/Index'

import { getDigimonCp, getDigimonDisplayName } from '@/Helpers/Digimon/Index'
import { getTexts } from '@/Helpers/Language/Index'
import { getSortGroupInitialLabel } from '@/Helpers/Systems/Sorting/Index'

export function getDigimonCollectionSortGroupLabel(
  digimon: CapturedDigimon,
  species: DigimonSpecies | undefined,
  sortMethod: DigimonCollectionSortMethod,
  locale: string
) {
  if (sortMethod === 'name') {
    return getSortGroupInitialLabel(
      getDigimonDisplayName(digimon, species),
      locale
    )
  }

  if (sortMethod === 'stage') return species?.stage ?? '—'

  if (sortMethod === 'recent') {
    return new Date(digimon.capturedAt).toLocaleDateString(locale, {
      month: 'long',
      year: 'numeric'
    })
  }

  const cp = getDigimonCp(species, digimon)
  if (cp === null) return '—'

  const start = Math.floor(cp / 1000) * 1000
  const numberFormat = new Intl.NumberFormat(locale)

  return `${numberFormat.format(start)}–${numberFormat.format(
    start + 999
  )} ${getTexts('DIGIMON_CP_LABEL')}`
}
