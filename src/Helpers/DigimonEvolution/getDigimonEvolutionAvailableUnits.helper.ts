import type {
  DigimonEvolutionResources,
  DigimonPatternRequirement
} from '../../Types'
import { getDigimonEvolutionAvailableQuantity } from './getDigimonEvolutionAvailableQuantity.helper'

export function getDigimonEvolutionAvailableUnits(
  requirement: DigimonPatternRequirement,
  resources: DigimonEvolutionResources
): number {
  return Math.floor(
    getDigimonEvolutionAvailableQuantity(requirement, resources) /
      Math.max(1, requirement.amountPerUnit)
  )
}
