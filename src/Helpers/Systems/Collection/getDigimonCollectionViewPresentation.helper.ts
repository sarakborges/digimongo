import type { CapturedDigimon, DigimonSpecies } from '@/Types'

import { getDigimonCp, getDigimonDisplayName } from '@/Helpers/Digimon'
import { getTexts } from '@/Helpers/Language'

export function getDigimonCollectionViewPresentation(
  digimon: CapturedDigimon,
  species?: DigimonSpecies
) {
  const cp = getDigimonCp(species, digimon)
  const title = getDigimonDisplayName(digimon, species)
  const description = `${getTexts('DIGIMON_CP_LABEL')} ${cp ?? '—'}`
  const ariaLabel =
    cp === null
      ? getTexts('GAME_COLLECTION_ENTRY_CP_UNAVAILABLE_LABEL', {
          '{{NAME}}': title
        })
      : getTexts('GAME_COLLECTION_ENTRY_CP_LABEL', {
          '{{NAME}}': title,
          '{{CP}}': String(cp)
        })

  return {
    title,
    meta: description,
    description,
    ariaLabel,
    metaPosition: 'before-artwork' as const,
    artworkEffect: 'glow' as const
  }
}
