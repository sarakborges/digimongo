import fields from '../../GameData/Catalogs/fields.json'
import items from '../../GameData/Catalogs/items.json'
import type { DigimonPatternRequirement } from '../../Types'
import { getTexts } from '../Language'

import { DIGIMON_SPECIES } from '../../Constants/Digimon.constants'

export function getDigimonEvolutionRequirementLabel(
  requirement: DigimonPatternRequirement
): string {
  switch (requirement.type) {
    case 'digitalEnergy':
      return getTexts('DIGIMON_EVOLUTION_DIGITAL_ENERGY')
    case 'speciesCode':
      return getTexts('DIGIMON_EVOLUTION_SPECIES_CODE', {
        '{{NAME}}':
          DIGIMON_SPECIES[requirement.resourceId]?.name ??
          requirement.resourceId
      })
    case 'fieldCode': {
      const field = fields.find((item) => item.name === requirement.resourceId)
      return getTexts('DIGIMON_EVOLUTION_FIELD_CODE', {
        '{{CODE}}': field?.code ?? requirement.resourceId
      })
    }
    case 'attributeCode':
      return getTexts('DIGIMON_EVOLUTION_ATTRIBUTE_CODE', {
        '{{NAME}}': requirement.resourceId
      })
    case 'item':
      return (
        items.find((item) => item.id === requirement.resourceId)?.name ??
        requirement.resourceId
      )
  }
}
