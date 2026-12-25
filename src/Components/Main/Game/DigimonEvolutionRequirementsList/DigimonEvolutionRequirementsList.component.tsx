import type { DigimonPatternRequirementType } from '../../../../Types'
import { DigimonEvolutionRequirement } from '../DigimonEvolutionRequirement'

import {
  getDigimonEvolutionAvailableUnits,
  getDigimonEvolutionRequirementLabel
} from '../../../../Helpers/DigimonEvolution'

import type { DigimonEvolutionRequirementsListProps } from './DigimonEvolutionRequirementsList.type'

const getRequirementKey = (
  type: DigimonPatternRequirementType,
  resourceId: string
) => type + ':' + resourceId

export function DigimonEvolutionRequirementsList({
  requirements,
  resources,
  selection,
  disabled,
  atLimit,
  onQuantityChange
}: DigimonEvolutionRequirementsListProps) {
  return (
    <>
      {requirements.map((requirement) => {
        const key = getRequirementKey(requirement.type, requirement.resourceId)
        return (
          <DigimonEvolutionRequirement
            key={key}
            label={getDigimonEvolutionRequirementLabel(requirement)}
            quantity={selection[key] ?? 0}
            available={getDigimonEvolutionAvailableUnits(
              requirement,
              resources
            )}
            percentage={requirement.percentage}
            onDecrease={() => onQuantityChange(requirement, -1)}
            onIncrease={() => onQuantityChange(requirement, 1)}
            disabled={disabled}
            increaseDisabled={atLimit}
          />
        )
      })}
    </>
  )
}
