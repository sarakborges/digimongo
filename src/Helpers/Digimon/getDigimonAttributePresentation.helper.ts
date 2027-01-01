import type { DigimonAttribute } from '@/Types/Index'

import { type TextKey, getTexts } from '@/Helpers/Language/Index'

const attributeTextKeys: Record<DigimonAttribute, TextKey> = {
  Data: 'DIGIMON_ATTRIBUTE_DATA',
  Virus: 'DIGIMON_ATTRIBUTE_VIRUS',
  Vaccine: 'DIGIMON_ATTRIBUTE_VACCINE',
  'No Attribute': 'DIGIMON_ATTRIBUTE_NO_ATTRIBUTE'
}

const attributeImagePaths: Record<DigimonAttribute, string> = {
  Data: '/attributes/da.png',
  Virus: '/attributes/vi.png',
  Vaccine: '/attributes/va.png',
  'No Attribute': '/attributes/na.png'
}

export function getDigimonAttributePresentation(attribute?: DigimonAttribute) {
  return {
    attribute: attribute
      ? getTexts(attributeTextKeys[attribute])
      : getTexts('DIGIMON_ATTRIBUTE_UNKNOWN'),
    attributeImage: attribute ? attributeImagePaths[attribute] : undefined
  }
}
