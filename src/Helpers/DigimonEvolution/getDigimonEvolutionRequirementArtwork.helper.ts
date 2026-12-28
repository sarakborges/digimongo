import { DIGIMON_SPECIES } from '@/Constants/Digimon.constants'
import { DIGIMON_FIELD_BY_ID, DIGIMON_FIELD_BY_NAME } from '@/GameData/Fields'
import items from '@/GameData/Catalogs/items.json'
import { getDigimonAttributePresentation } from '@/Helpers/Digimon'
import type { DigimonAttribute, DigimonPatternRequirement } from '@/Types'

export function getDigimonEvolutionRequirementArtwork(
  requirement: DigimonPatternRequirement
): string | undefined {
  switch (requirement.type) {
    case 'speciesCode':
      return DIGIMON_SPECIES[requirement.resourceId]?.image
    case 'fieldCode':
      return (
        DIGIMON_FIELD_BY_NAME[requirement.resourceId]?.image ??
        DIGIMON_FIELD_BY_ID[requirement.resourceId]?.image
      )
    case 'attributeCode':
      return getDigimonAttributePresentation(
        requirement.resourceId as DigimonAttribute
      ).attributeImage
    case 'item':
      return items.find((item) => item.id === requirement.resourceId)?.artwork
    default:
      return undefined
  }
}
