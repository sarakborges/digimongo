import { ITEM_CATALOG } from '../../GameData/Catalogs/items'
import { DIGIMON_FIELD_BY_ID, DIGIMON_FIELD_BY_NAME } from '../../GameData/Fields'

import type { DigimonAttribute, DigimonPatternRequirement } from '../../Types'

import { DIGIMON_SPECIES } from '../../Constants/Digimon.constants'

import { getDigimonAttributePresentation } from '../Digimon'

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
      return ITEM_CATALOG.find(
        (item) => item.id === requirement.resourceId
      )?.artwork
    default:
      return undefined
  }
}
