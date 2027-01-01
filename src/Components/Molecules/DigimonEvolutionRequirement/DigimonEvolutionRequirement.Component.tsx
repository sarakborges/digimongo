import type {
  DigimonEvolutionRequirementProps
} from './DigimonEvolutionRequirement.Type'
import { FaBolt, FaMinus, FaPlus } from 'react-icons/fa6'

import {
  getDigimonEvolutionRequirementArtwork,
  getDigimonEvolutionRequirementLabel
} from '@/Helpers/DigimonEvolution/Index'
import { getTexts } from '@/Helpers/Language/Index'

import { Button } from '@/DesignSystem/Button/Index'

import './DigimonEvolutionRequirement.Style.css'

export function DigimonEvolutionRequirement({
  requirement,
  quantity,
  available,
  onDecrease,
  onIncrease
}: DigimonEvolutionRequirementProps) {
  const label = getDigimonEvolutionRequirementLabel(requirement)
  const artwork = getDigimonEvolutionRequirementArtwork(requirement)
  const detail = requirement.mandatory
    ? null
    : getTexts('GAME_EVOLUTION_REQUIREMENT_PERCENTAGE', {
        '{{PERCENT}}': String(requirement.percentage)
      })

  return (
    <div className="digimon-evolution-modal-requirement">
      <div className="digimon-evolution-modal-requirement-info">
        <div className="digimon-evolution-modal-requirement-label">
          <span
            data-slot="artwork"
            data-size={requirement.type === 'item' ? 'small' : undefined}
          >
            {requirement.type === 'digitalEnergy' ? (
              <FaBolt aria-hidden="true" />
            ) : artwork ? (
              <img src={artwork} alt="" aria-hidden="true" draggable={false} />
            ) : null}
          </span>
          <strong data-slot="label">{label.toLocaleUpperCase()}</strong>
          {!requirement.mandatory && (
            <span data-slot="available">({available})</span>
          )}
          {detail && <span data-slot="detail">{detail}</span>}
        </div>
      </div>
      <div className="digimon-evolution-modal-requirement-controls">
        {!requirement.mandatory && (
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
        )}
        <strong
          className="digimon-evolution-modal-requirement-quantity"
          data-insufficient={
            requirement.mandatory && available < requirement.amountPerUnit
              ? 'true'
              : undefined
          }
        >
          {requirement.mandatory
            ? `${available.toLocaleString()} / ${requirement.amountPerUnit.toLocaleString()}`
            : quantity}
        </strong>
        {!requirement.mandatory && (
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
        )}
      </div>
    </div>
  )
}
