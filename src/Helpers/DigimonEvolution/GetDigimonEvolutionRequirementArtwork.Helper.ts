import {
  DIGIMON_FIELD_BY_ID,
  DIGIMON_FIELD_BY_NAME
} from '@/GameData/Fields/Index'
import { ITEM_CATALOG } from '@/GameData/Items/Index'

import type { DigimonAttribute, DigimonPatternRequirement } from '@/Types/Index'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.Constants'

import { getDigimonAttributePresentation } from '@/Helpers/Digimon/Index'

export function getDigimonEvolutionRequirementArtwork(
  requirement: DigimonPatternRequirement
): string | undefined {
  switch (requirement.type) {
    case 'fieldCode':
      return (
        DIGIMON_FIELD_BY_NAME[requirement.resourceId]?.image ??
        DIGIMON_FIELD_BY_ID[requirement.resourceId]?.image
      )
    case 'speciesCode':
      return DIGIMON_SPECIES[requirement.resourceId]?.image
    case 'attributeCode':
      return getDigimonAttributePresentation(
        requirement.resourceId as DigimonAttribute
      ).attributeImage
    case 'item':
      return ITEM_CATALOG.find((item) => item.id === requirement.resourceId)
        ?.artwork
    case 'digitalEnergy':
      return undefined
  }
}
