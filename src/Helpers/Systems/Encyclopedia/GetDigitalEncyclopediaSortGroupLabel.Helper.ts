import type {
  DigimonSpecies,
  DigitalEncyclopediaSortMethod
} from '../../../Types'
import { getTexts } from '../../Language'
import { getSortGroupInitialLabel } from '../Sorting/Index'

export function getDigitalEncyclopediaSortGroupLabel(
  species: DigimonSpecies,
  sortMethod: DigitalEncyclopediaSortMethod,
  locale: string
) {
  if (sortMethod === 'stage') return species.stage
  if (sortMethod === 'attribute') {
    return species.attribute || getTexts('DIGIMON_ATTRIBUTE_UNKNOWN')
  }

  return getSortGroupInitialLabel(species.name, locale)
}
