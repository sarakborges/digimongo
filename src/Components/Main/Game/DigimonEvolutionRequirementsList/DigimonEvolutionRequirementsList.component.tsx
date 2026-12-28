import type { DigimonPatternRequirementType } from '@/Types'

import {
  getDigimonEvolutionAvailableQuantity,
  getDigimonEvolutionAvailableUnits,
  getDigimonEvolutionRequirementLabel
} from '@/Helpers/DigimonEvolution'
import { getTexts } from '@/Helpers/Language'

import { DigimonEvolutionRequirement } from '@/Components/Main/Game/DigimonEvolutionRequirement'
import type { DigimonEvolutionRequirementsListProps } from '@/Components/Main/Game/DigimonEvolutionRequirementsList/DigimonEvolutionRequirementsList.type'

import '@/Components/Main/Game/DigimonEvolutionRequirementsList/DigimonEvolutionRequirementsList.style.css'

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
  const groups = [
    {
      key: 'required',
      label: getTexts('DIGIMON_EVOLUTION_REQUIRED_MATERIALS'),
      requirements: requirements.filter((requirement) => requirement.mandatory)
    },
    {
      key: 'composable',
      label: getTexts('DIGIMON_EVOLUTION_COMPOSABLE_MATERIALS'),
      requirements: requirements.filter((requirement) => !requirement.mandatory)
    }
  ]

  return (
    <>
      {groups.map(
        (group) =>
          group.requirements.length > 0 && (
            <section
              key={group.key}
              className="digimon-evolution-modal-material-group"
            >
              <h3 data-slot="heading">{group.label}</h3>
              {group.requirements.map((requirement) => {
                const key = getRequirementKey(
                  requirement.type,
                  requirement.resourceId
                )

                return (
                  <DigimonEvolutionRequirement
                    key={key}
                    label={getDigimonEvolutionRequirementLabel(requirement)}
                    quantity={selection[key] ?? 0}
                    available={
                      requirement.mandatory
                        ? getDigimonEvolutionAvailableQuantity(
                            requirement,
                            resources
                          )
                        : getDigimonEvolutionAvailableUnits(
                            requirement,
                            resources
                          )
                    }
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
            </section>
          )
      )}
    </>
  )
}
