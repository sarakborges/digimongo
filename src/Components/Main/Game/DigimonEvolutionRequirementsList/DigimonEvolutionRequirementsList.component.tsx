import { FaBolt } from 'react-icons/fa6'

import {
  getDigimonEvolutionRequirementArtwork,
  getDigimonEvolutionRequirementAvailableCount,
  getDigimonEvolutionRequirementLabel
} from '@/Helpers/DigimonEvolution'
import { getTexts } from '@/Helpers/Language'

import { DigimonEvolutionRequirement } from '@/Components/Main/Game/DigimonEvolutionRequirement'
import '@/Components/Main/Game/DigimonEvolutionRequirementsList/DigimonEvolutionRequirementsList.style.css'
import type { DigimonEvolutionRequirementsListProps } from '@/Components/Main/Game/DigimonEvolutionRequirementsList/DigimonEvolutionRequirementsList.type'

export function DigimonEvolutionRequirementsList({
  requirements,
  resources,
  selection,
  disabled,
  atLimit,
  onQuantityChange
}: DigimonEvolutionRequirementsListProps) {
  const required = requirements.filter((item) => item.mandatory)
  const composable = requirements.filter((item) => !item.mandatory)
  const groups = [
    {
      key: 'required',
      label: getTexts('DIGIMON_EVOLUTION_REQUIRED_MATERIALS'),
      requirements: required
    },
    {
      key: 'composable',
      label: getTexts('DIGIMON_EVOLUTION_COMPOSABLE_MATERIALS'),
      requirements: composable
    }
  ]

  return (
    <>
      {groups.map(({ key, label, requirements }) =>
        requirements.length === 0 ? null : (
          <section key={key} className="digimon-evolution-modal-material-group">
            <h3 data-slot="heading">{label}</h3>
            {requirements.map((requirement) => {
              const requirementKey =
                requirement.type + ':' + requirement.resourceId
              const available = getDigimonEvolutionRequirementAvailableCount(
                requirement,
                resources
              )

              return (
                <DigimonEvolutionRequirement
                  key={requirementKey}
                  label={getDigimonEvolutionRequirementLabel(requirement)}
                  artwork={getDigimonEvolutionRequirementArtwork(requirement)}
                  icon={
                    requirement.type === 'digitalEnergy' ? (
                      <FaBolt aria-hidden="true" />
                    ) : undefined
                  }
                  quantity={selection[requirementKey] ?? 0}
                  available={available}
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
