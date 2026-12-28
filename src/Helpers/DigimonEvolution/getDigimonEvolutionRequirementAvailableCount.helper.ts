import type {
  DigimonEvolutionResources,
  DigimonPatternRequirement
} from '../../Types'
import { getDigimonEvolutionAvailableQuantity } from './getDigimonEvolutionAvailableQuantity.helper'
import { getDigimonEvolutionAvailableUnits } from './getDigimonEvolutionAvailableUnits.helper'

export function getDigimonEvolutionRequirementAvailableCount(
  requirement: DigimonPatternRequirement,
  resources: DigimonEvolutionResources
): number {
  return requirement.mandatory
    ? getDigimonEvolutionAvailableQuantity(requirement, resources)
    : getDigimonEvolutionAvailableUnits(requirement, resources)
}
