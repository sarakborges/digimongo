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
}

export function DigimonEvolutionRequirement({
  label,
  quantity,
  available,
  percentage,
  onDecrease,
  onIncrease,
  disabled = false
}: DigimonEvolutionRequirementProps) {
  return (
    <div className="digimon-evolution-modal-requirement">
      <div className="digimon-evolution-modal-requirement-info">
        <span>{label}</span>
        <strong>
          {getTexts('GAME_EVOLUTION_REQUIREMENT_COUNT', {
            '{{SELECTED}}': String(quantity),
            '{{AVAILABLE}}': String(available)
          })}
        </strong>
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
          aria-label={getTexts('GAME_EVOLUTION_DECREASE_LABEL', {
            '{{NAME}}': label
          })}
          onClick={onDecrease}
          disabled={disabled || quantity === 0}
        >
          <FaMinus aria-hidden="true" />
        </Button>
        <Button
          type="button"
          size="control"
          aria-label={getTexts('GAME_EVOLUTION_INCREASE_LABEL', {
            '{{NAME}}': label
          })}
          onClick={onIncrease}
          disabled={disabled || quantity >= available}
        >
          <FaPlus aria-hidden="true" />
        </Button>
      </div>
    </div>
  )
}
