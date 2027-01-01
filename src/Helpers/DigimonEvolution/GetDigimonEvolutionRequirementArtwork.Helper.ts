import { DIGIMON_FIELDS } from '@/GameData/Fields/Index'
import { ITEM_CATALOG } from '@/GameData/Items/Index'

import type {
  DigimonAttribute,
  DigimonPatternRequirement
} from '@/Types/Index'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.Constants'

import { getDigimonAttributePresentation } from '@/Helpers/Digimon/Index'

export function getDigimonEvolutionRequirementArtwork(
  requirement: DigimonPatternRequirement
): string | undefined {
  switch (requirement.type) {
    case 'fieldCode':
      return DIGIMON_FIELDS.find(
        (field) => field.name === requirement.resourceId
      )?.image
    case 'speciesCode':
      return DIGIMON_SPECIES[requirement.resourceId]?.image
    case 'attributeCode':
      return getDigimonAttributePresentation(
        requirement.resourceId as DigimonAttribute
      ).attributeImage
    case 'item':
      return ITEM_CATALOG.find(
        (item) => item.id === requirement.resourceId
      )?.artwork
    case 'digitalEnergy':
      return undefined
  }
}
