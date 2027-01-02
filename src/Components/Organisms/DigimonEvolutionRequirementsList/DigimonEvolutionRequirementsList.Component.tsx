import type { DigimonEvolutionRequirementsListProps } from './DigimonEvolutionRequirementsList.Type'

import { getDigimonEvolutionRequirementAvailableCount } from '@/Helpers/DigimonEvolution/Index'
import { getTexts } from '@/Helpers/Language/Index'

import { DigimonEvolutionRequirement } from '@/Components/Molecules/DigimonEvolutionRequirement/Index'

import './DigimonEvolutionRequirementsList.Style.css'

export function DigimonEvolutionRequirementsList({
  requirements,
  resources,
  selection,
  atLimit,
  onQuantityChange
}: DigimonEvolutionRequirementsListProps) {
  const groups = [
    {
      key: 'required',
      label: getTexts('DIGIMON_EVOLUTION_REQUIRED_MATERIALS'),
      requirements: requirements.filter((item) => item.mandatory)
    },
    {
      key: 'composable',
      label: getTexts('DIGIMON_EVOLUTION_COMPOSABLE_MATERIALS'),
      requirements: requirements.filter((item) => !item.mandatory)
    }
  ]

  return (
    <>
      {groups.map(({ key, label, requirements: groupRequirements }) =>
        groupRequirements.length === 0 ? null : (
          <section key={key} className="digimon-evolution-modal-material-group">
            <h3 data-slot="heading">{label}</h3>
            {groupRequirements.map((requirement) => {
              const requirementKey = `${requirement.type}:${requirement.resourceId}`
              const quantity = selection[requirementKey] ?? 0
              const available = getDigimonEvolutionRequirementAvailableCount(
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
                  key={requirementKey}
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
          </section>
        )
      )}
    </>
  )
}
