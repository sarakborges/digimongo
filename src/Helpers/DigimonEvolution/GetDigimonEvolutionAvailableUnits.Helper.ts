import { getDigimonEvolutionAvailableQuantity } from './GetDigimonEvolutionAvailableQuantity.Helper'

import type {
  DigimonEvolutionResources,
  DigimonPatternRequirement
} from '@/Types/Index'

export function getDigimonEvolutionAvailableUnits(
  requirement: DigimonPatternRequirement,
  resources: DigimonEvolutionResources
): number {
  return Math.floor(
    getDigimonEvolutionAvailableQuantity(requirement, resources) /
      Math.max(1, requirement.amountPerUnit)
  )
}
