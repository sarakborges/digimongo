import type { DigimonPatternRequirement } from '../../Types'
import fields from '../../GameData/Catalogs/fields.json'
import { DIGIMON_SPECIES } from '../../Constants/Digimon.constants'
import { getTexts } from '../Language'

export function getDigimonEvolutionRequirementLabel(
  requirement: DigimonPatternRequirement
): string {
  switch (requirement.type) {
    case 'digitalEnergy':
      return getTexts('GAME_EVOLUTION_DIGITAL_ENERGY')
    case 'speciesCode':
      return getTexts('GAME_EVOLUTION_SPECIES_CODE', {
        '{{NAME}}': DIGIMON_SPECIES[requirement.resourceId]?.name ?? requirement.resourceId
      })
    case 'fieldCode': {
      const field = fields.find((item) => item.name === requirement.resourceId)
      return getTexts('GAME_EVOLUTION_FIELD_CODE', {
        '{{CODE}}': field?.code ?? requirement.resourceId
      })
    }
    case 'attributeCode':
      return getTexts('GAME_EVOLUTION_ATTRIBUTE_CODE', {
        '{{NAME}}': requirement.resourceId
      })
  }
}
