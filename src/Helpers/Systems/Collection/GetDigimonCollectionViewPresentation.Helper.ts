import type { CapturedDigimon, DigimonSpecies } from '@/Types/Index'

import { getDigimonCp, getDigimonDisplayName } from '@/Helpers/Digimon/Index'
import { getTexts } from '@/Helpers/Language/Index'

export function getDigimonCollectionViewPresentation(
  digimon: CapturedDigimon,
  species?: DigimonSpecies
) {
  const cp = getDigimonCp(species, digimon)

  return {
    title: getDigimonDisplayName(digimon, species),
    meta: `${getTexts('DIGIMON_CP_LABEL')} ${cp ?? '—'}`
  }
}
