import type {
  DigimonEvolutionResources,
  DigimonPatternRequirement
} from '@/Types/Index'

export function getDigimonEvolutionAvailableQuantity(
  requirement: DigimonPatternRequirement,
  resources: DigimonEvolutionResources
): number {
  switch (requirement.type) {
    case 'digitalEnergy':
      return Math.max(0, resources.digitalEnergy)
    case 'fieldCode':
      return Math.max(0, resources.fieldCodes[requirement.resourceId] ?? 0)
    case 'attributeCode':
      return Math.max(0, resources.attributeCodes[requirement.resourceId] ?? 0)
    case 'speciesCode':
      return Math.max(0, resources.speciesCodes[requirement.resourceId] ?? 0)
    case 'item':
      return Math.max(0, resources.items?.[requirement.resourceId] ?? 0)
  }
}
