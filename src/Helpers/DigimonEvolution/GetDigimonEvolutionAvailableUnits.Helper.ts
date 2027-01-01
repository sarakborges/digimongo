import type {
  DigimonEvolutionResources,
  DigimonPatternRequirement
} from '@/Types/Index'

import { getDigimonEvolutionAvailableQuantity } from './GetDigimonEvolutionAvailableQuantity.Helper'

export function getDigimonEvolutionAvailableUnits(
  requirement: DigimonPatternRequirement,
  resources: DigimonEvolutionResources
): number {
  return Math.floor(
    getDigimonEvolutionAvailableQuantity(requirement, resources) /
      Math.max(1, requirement.amountPerUnit)
  )
}
