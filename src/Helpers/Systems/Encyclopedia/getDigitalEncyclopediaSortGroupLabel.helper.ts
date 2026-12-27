import type {
  DigimonSpecies,
  DigitalEncyclopediaSortMethod
} from '../../../Types'
import { getTexts } from '../../Language'

export function getDigitalEncyclopediaSortGroupLabel(
  species: DigimonSpecies,
  sortMethod: DigitalEncyclopediaSortMethod,
  locale: string
) {
  if (sortMethod === 'stage') return species.stage
  if (sortMethod === 'attribute') {
    return species.attribute || getTexts('DIGIMON_ATTRIBUTE_UNKNOWN')
  }

  return species.name.trim().charAt(0).toLocaleUpperCase(locale) || '#'
}
