import { FaMinus, FaPlus } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'

import { Button } from '@/DesignSystem/Button'

import { DigimonArtwork } from '@/Components/Main/Game/DigimonArtwork'
import '@/Components/Main/Game/DigimonEvolutionRequirement/DigimonEvolutionRequirement.style.css'
import type { DigimonEvolutionRequirementProps } from '@/Components/Main/Game/DigimonEvolutionRequirement/DigimonEvolutionRequirement.type'

export function DigimonEvolutionRequirement({
  label,
  artwork,
  icon,
  quantity,
  available,
  percentage,
  amountPerUnit,
  mandatory = false,
  onDecrease,
  onIncrease,
  disabled = false,
  increaseDisabled = false
}: DigimonEvolutionRequirementProps) {
  const detail = mandatory
    ? null
    : getTexts('GAME_EVOLUTION_REQUIREMENT_PERCENTAGE', {
        '{{PERCENT}}': String(percentage)
      })

  return (
    <div className="digimon-evolution-modal-requirement">
      <div className="digimon-evolution-modal-requirement-info">
        <div className="digimon-evolution-modal-requirement-label">
          <span data-slot="artwork">
            {icon ?? (
              <DigimonArtwork
                className="digimon-evolution-modal-requirement-artwork-image"
                src={artwork}
                alt={label}
                draggable={false}
              />
            )}
          </span>
          {!mandatory && <span data-slot="available">({available})</span>}
          {detail && <span data-slot="detail">{detail}</span>}
        </div>
      </div>
      <div className="digimon-evolution-modal-requirement-controls">
        {!mandatory && (
          <Button
            type="button"
            variant="secondary"
            size="control-mini"
            aria-label={getTexts('GAME_EVOLUTION_DECREASE_LABEL', {
              '{{NAME}}': label
            })}
            onClick={onDecrease}
            disabled={disabled || quantity === 0}
          >
            <FaMinus aria-hidden="true" />
          </Button>
        )}
        <strong
          className="digimon-evolution-modal-requirement-quantity"
          data-insufficient={
            mandatory && available < amountPerUnit ? 'true' : undefined
          }
        >
          {mandatory
            ? `${available.toLocaleString()} / ${amountPerUnit.toLocaleString()}`
            : quantity}
        </strong>
        {!mandatory && (
          <Button
            type="button"
            size="control-mini"
            aria-label={getTexts('GAME_EVOLUTION_INCREASE_LABEL', {
              '{{NAME}}': label
            })}
            onClick={onIncrease}
            disabled={disabled || increaseDisabled || quantity >= available}
          >
            <FaPlus aria-hidden="true" />
          </Button>
        )}
      </div>
    </div>
  )
}
