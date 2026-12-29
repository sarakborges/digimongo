import type { DigimonPatternRequirementType } from '@/Types'

import { getDigimonEvolutionAvailableUnits } from '@/Helpers/DigimonEvolution'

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
  atLimit,
  onQuantityChange
}: DigimonEvolutionRequirementsListProps) {
  return (
    <>
      {requirements.map((requirement) => {
        const key = getRequirementKey(requirement.type, requirement.resourceId)
        const quantity = selection[key] ?? 0
        const available = getDigimonEvolutionAvailableUnits(
          requirement,
          resources
        )
        const canDecrease =
          Boolean(onQuantityChange) &&
          !requirement.mandatory &&
          quantity > 0
        const canIncrease =
          Boolean(onQuantityChange) &&
          !requirement.mandatory &&
          !atLimit &&
          quantity < available

        return (
          <DigimonEvolutionRequirement
            key={key}
            requirement={requirement}
            quantity={quantity}
            available={available}
            onDecrease={
              canDecrease
                ? () => onQuantityChange?.(requirement, -1)
                : undefined
            }
            onIncrease={
              canIncrease
                ? () => onQuantityChange?.(requirement, 1)
                : undefined
            }
          />
        )
      })}
    </>
  )
}
