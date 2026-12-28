import type {
  DigimonEvolutionResources,
  DigimonPatternRequirement
} from '../../Types'

export function getDigimonEvolutionAvailableUnits(
  requirement: DigimonPatternRequirement,
  resources: DigimonEvolutionResources
): number {
  const amountPerUnit = Math.max(1, requirement.amountPerUnit)
  let available = 0

  switch (requirement.type) {
    case 'digitalEnergy':
      available = resources.digitalEnergy
      break
    case 'fieldCode':
      available = resources.fieldCodes[requirement.resourceId] ?? 0
      break
    case 'attributeCode':
      available = resources.attributeCodes[requirement.resourceId] ?? 0
      break
    case 'speciesCode':
      available = resources.speciesCodes[requirement.resourceId] ?? 0
      break
    case 'item':
      available = resources.items?.[requirement.resourceId] ?? 0
      break
  }

  return Math.floor(Math.max(0, available) / amountPerUnit)
}
