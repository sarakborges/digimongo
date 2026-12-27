import type { DigimonPatternRequirementType } from '@/Types'

import {
  getDigimonEvolutionAvailableUnits,
  getDigimonEvolutionRequirementLabel
} from '@/Helpers/DigimonEvolution'

import { DigimonEvolutionRequirement } from '@/Components/Main/Game/DigimonEvolutionRequirement'
import type { DigimonEvolutionRequirementsListProps } from '@/Components/Main/Game/DigimonEvolutionRequirementsList/DigimonEvolutionRequirementsList.type'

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
