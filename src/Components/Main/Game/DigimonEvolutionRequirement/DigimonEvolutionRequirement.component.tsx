import { FaMinus, FaPlus } from 'react-icons/fa6'

import { getDigimonEvolutionRequirementLabel } from '@/Helpers/DigimonEvolution'
import { getTexts } from '@/Helpers/Language'

import { Button } from '@/DesignSystem/Button'

import '@/Components/Main/Game/DigimonEvolutionRequirement/DigimonEvolutionRequirement.style.css'
import type { DigimonEvolutionRequirementProps } from '@/Components/Main/Game/DigimonEvolutionRequirement/DigimonEvolutionRequirement.type'

export function DigimonEvolutionRequirement({
  requirement,
  quantity,
  available,
  onDecrease,
  onIncrease
}: DigimonEvolutionRequirementProps) {
  const label = getDigimonEvolutionRequirementLabel(requirement)
  const detail = requirement.mandatory
    ? getTexts('GAME_EVOLUTION_REQUIREMENT_REQUIRED_AMOUNT', {
        '{{AMOUNT}}': requirement.amountPerUnit.toLocaleString()
      })
    : getTexts('GAME_EVOLUTION_REQUIREMENT_PERCENTAGE', {
        '{{PERCENT}}': String(requirement.percentage)
      })

  return (
    <div className="digimon-evolution-modal-requirement">
      <div className="digimon-evolution-modal-requirement-info">
        <div className="digimon-evolution-modal-requirement-label">
          <strong data-slot="label">{label.toLocaleUpperCase()}</strong>
          <span data-slot="available">({available})</span>
        </div>
        <span data-slot="detail">{detail}</span>
      </div>
      <div className="digimon-evolution-modal-requirement-controls">
        <Button
          type="button"
          variant="secondary"
          size="control"
          small
          aria-label={getTexts('GAME_EVOLUTION_DECREASE_LABEL', {
            '{{NAME}}': label
          })}
          onClick={onDecrease}
          disabled={!onDecrease}
        >
          <FaMinus aria-hidden="true" />
        </Button>
        <strong className="digimon-evolution-modal-requirement-quantity">
          {quantity}
        </strong>
        <Button
          type="button"
          size="control"
          small
          aria-label={getTexts('GAME_EVOLUTION_INCREASE_LABEL', {
            '{{NAME}}': label
          })}
          onClick={onIncrease}
          disabled={!onIncrease}
        >
          <FaPlus aria-hidden="true" />
        </Button>
      </div>
    </div>
  )
}
