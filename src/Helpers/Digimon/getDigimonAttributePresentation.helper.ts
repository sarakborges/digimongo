import type { DigimonAttribute } from '../../Types'
import { type TextKey, getTexts } from '../Language'

const attributeTextKeys: Record<DigimonAttribute, TextKey> = {
  Data: 'DIGIMON_ATTRIBUTE_DATA',
  Virus: 'DIGIMON_ATTRIBUTE_VIRUS',
  Vaccine: 'DIGIMON_ATTRIBUTE_VACCINE',
  'No Attribute': 'DIGIMON_ATTRIBUTE_NO_ATTRIBUTE'
}

const attributeImagePaths: Record<DigimonAttribute, string> = {
  Data: '/attributes/da.webp',
  Virus: '/attributes/vi.webp',
  Vaccine: '/attributes/va.webp',
  'No Attribute': '/attributes/na.webp'
}

export function getDigimonAttributePresentation(attribute?: DigimonAttribute) {
  return {
    attribute: attribute
      ? getTexts(attributeTextKeys[attribute])
      : getTexts('DIGIMON_ATTRIBUTE_UNKNOWN'),
    attributeImage: attribute ? attributeImagePaths[attribute] : undefined
  }
}
