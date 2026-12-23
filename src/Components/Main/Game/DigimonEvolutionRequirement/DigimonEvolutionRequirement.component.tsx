import { Button } from '../../../../DesignSystem/Button'
import { FaMinus, FaPlus } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './DigimonEvolutionRequirement.style.css'

type DigimonEvolutionRequirementProps = {
  label: string
  quantity: number
  available: number
  percentage: number
  onDecrease: () => void
  onIncrease: () => void
  disabled?: boolean
  increaseDisabled?: boolean
}

export function DigimonEvolutionRequirement({
  label,
  quantity,
  available,
  percentage,
  onDecrease,
  onIncrease,
  disabled = false,
  increaseDisabled = false
}: DigimonEvolutionRequirementProps) {
  const upperLabel = label.toLocaleUpperCase()

  return (
    <div className="digimon-evolution-modal-requirement">
      <div className="digimon-evolution-modal-requirement-info">
        <div className="digimon-evolution-modal-requirement-label">
          <strong>{upperLabel}</strong>
          <span>({available})</span>
        </div>
        <span>
          {getTexts('GAME_EVOLUTION_REQUIREMENT_PERCENTAGE', {
            '{{PERCENT}}': String(percentage)
          })}
        </span>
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
          disabled={disabled || quantity === 0}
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
          disabled={disabled || increaseDisabled || quantity >= available}
        >
          <FaPlus aria-hidden="true" />
        </Button>
      </div>
    </div>
  )
}
