import type { DigimonAttribute } from '../../Types'
import { type TextKey, getTexts } from '../Language'

const attributeTextKeys: Record<DigimonAttribute, TextKey> = {
  Data: 'DIGIMON_ATTRIBUTE_DATA',
  Vaccine: 'DIGIMON_ATTRIBUTE_VACCINE',
  Virus: 'DIGIMON_ATTRIBUTE_VIRUS',
  Free: 'DIGIMON_ATTRIBUTE_FREE',
  Variable: 'DIGIMON_ATTRIBUTE_VARIABLE',
  Unknown: 'DIGIMON_ATTRIBUTE_UNKNOWN',
  None: 'DIGIMON_ATTRIBUTE_NONE'
}

const attributeImagePaths: Partial<Record<DigimonAttribute, string>> = {
  Data: '/attributes/da.webp',
  None: '/attributes/na.webp',
  Vaccine: '/attributes/va.webp',
  Virus: '/attributes/vi.webp'
}

export function getDigimonAttributePresentation(attribute?: DigimonAttribute) {
  return {
    attribute: attribute
      ? getTexts(attributeTextKeys[attribute])
      : getTexts('DIGIMON_ATTRIBUTE_UNKNOWN'),
    attributeImage: attribute ? attributeImagePaths[attribute] : undefined
  }
}
