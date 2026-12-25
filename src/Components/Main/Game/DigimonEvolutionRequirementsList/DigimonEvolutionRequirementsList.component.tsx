import type {
  DigimonEvolutionResources,
  DigimonPatternRequirement,
  DigimonPatternRequirementType
} from '../../../../Types'
import { DigimonEvolutionRequirement } from '../DigimonEvolutionRequirement'

import {
  getDigimonEvolutionAvailableUnits,
  getDigimonEvolutionRequirementLabel
} from '../../../../Helpers/DigimonEvolution'

type DigimonEvolutionRequirementsListProps = {
  requirements: DigimonPatternRequirement[]
  resources: DigimonEvolutionResources
  selection: Record<string, number>
  disabled: boolean
  atLimit: boolean
  onQuantityChange: (
    requirement: DigimonPatternRequirement,
    change: number
  ) => void
}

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
            amountPerUnit={requirement.amountPerUnit}
            mandatory={requirement.mandatory ?? false}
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
