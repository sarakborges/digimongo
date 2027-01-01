import type {
  DigimonEvolutionResources,
  DigimonPatternRequirement
} from '@/Types/Index'

import { getDigimonEvolutionAvailableQuantity } from './GetDigimonEvolutionAvailableQuantity.Helper'
import { getDigimonEvolutionAvailableUnits } from './GetDigimonEvolutionAvailableUnits.Helper'

export function getDigimonEvolutionRequirementAvailableCount(
  requirement: DigimonPatternRequirement,
  resources: DigimonEvolutionResources
): number {
  return requirement.mandatory
    ? getDigimonEvolutionAvailableQuantity(requirement, resources)
    : getDigimonEvolutionAvailableUnits(requirement, resources)
}
