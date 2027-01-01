import { DIGIMON_FIELDS } from '@/GameData/Fields/Index'
import { ITEM_CATALOG } from '@/GameData/Items/Index'

import type { DigimonPatternRequirement } from '@/Types/Index'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.Constants'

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
    case 'item':
      return ITEM_CATALOG.find(
        (item) => item.id === requirement.resourceId
      )?.artwork
    case 'digitalEnergy':
      return undefined
  }
}
