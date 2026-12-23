import { useState } from 'react'
import { Button } from '../../../../DesignSystem/Button'
import { Modal } from '../../../../DesignSystem/Modal'
import type {
  DigimonEvolutionResources,
  DigimonEvolutionSelection,
  DigimonPattern,
  DigimonPatternRequirement
} from '../../../../Types'
import {
  getDigimonEvolutionAvailableUnits,
  getDigimonEvolutionRequirementLabel
} from '../../../../Helpers/DigimonEvolution'
import { getTexts } from '../../../../Helpers/Language'
import { DIGIMON_SPECIES } from '../../../../Constants/Digimon.constants'
import { DigimonEvolutionRequirement } from '../DigimonEvolutionRequirement'

import './DigimonEvolutionModal.style.css'

type DigimonEvolutionModalProps = {
  open: boolean
  pattern: DigimonPattern
  resources: DigimonEvolutionResources
  onClose: () => void
  onConfirm: (composition: DigimonEvolutionSelection[]) => Promise<boolean>
}

const getRequirementKey = (requirement: DigimonPatternRequirement) =>
  requirement.type + ':' + requirement.resourceId

export function DigimonEvolutionModal({
  open,
  pattern,
  resources,
  onClose,
  onConfirm
}: DigimonEvolutionModalProps) {
  const [selection, setSelection] = useState<Record<string, number>>({})
  const [isSaving, setIsSaving] = useState(false)
  const [hasError, setHasError] = useState(false)
  const target = DIGIMON_SPECIES[pattern.targetSpeciesId]
  const progress = pattern.requirements.reduce(
    (total, requirement) =>
      total + (selection[getRequirementKey(requirement)] ?? 0) * requirement.percentage,
    0
  )

  const updateQuantity = (requirement: DigimonPatternRequirement, change: number) => {
    const key = getRequirementKey(requirement)
    const available = getDigimonEvolutionAvailableUnits(requirement, resources)
    setSelection((current) => ({
      ...current,
      [key]: Math.min(available, Math.max(0, (current[key] ?? 0) + change))
    }))
    setHasError(false)
  }

  const handleConfirm = async () => {
    setIsSaving(true)
    setHasError(false)
    const composition = pattern.requirements.flatMap((requirement) => {
      const quantity = selection[getRequirementKey(requirement)] ?? 0
      return quantity > 0
        ? [{ type: requirement.type, resourceId: requirement.resourceId, quantity }]
        : []
    })
    const succeeded = await onConfirm(composition)
    setIsSaving(false)
    if (succeeded) onClose()
    else setHasError(true)
  }

  if (!open || !target) return null
  const progressValue = Math.min(progress, 100)

  return (
    <Modal label={getTexts('GAME_EVOLUTION_MODAL_TITLE', { '{{NAME}}': target.name })}>
      <div className="digimon-evolution-modal">
        <h2>{getTexts('GAME_EVOLUTION_MODAL_TITLE', { '{{NAME}}': target.name })}</h2>
        <h3>{getTexts('GAME_EVOLUTION_REQUIREMENTS')}</h3>
        {pattern.requirements.map((requirement) => {
          const key = getRequirementKey(requirement)
          const available = getDigimonEvolutionAvailableUnits(requirement, resources)
          return (
            <DigimonEvolutionRequirement
              key={key}
              label={getDigimonEvolutionRequirementLabel(requirement)}
              quantity={selection[key] ?? 0}
              available={available}
              percentage={requirement.percentage}
              onDecrease={() => updateQuantity(requirement, -1)}
              onIncrease={() => updateQuantity(requirement, 1)}
              disabled={isSaving}
            />
          )
        })}
        <div className="digimon-evolution-modal-progress">
          <div
            className="digimon-evolution-modal-progress-track"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progressValue}
            aria-label={getTexts('GAME_EVOLUTION_PROGRESS', { '{{PERCENT}}': String(progress) })}
          >
            <span style={{ width: progressValue + '%' }} />
          </div>
          <strong>{getTexts('GAME_EVOLUTION_PROGRESS', { '{{PERCENT}}': String(progress) })}</strong>
        </div>
        {progress < 100 && (
          <p>{getTexts('GAME_EVOLUTION_REQUIRES_100')}</p>
        )}
        {hasError && (
          <p role="alert">{getTexts('GAME_EVOLUTION_ACTION_ERROR')}</p>
        )}
        <div className="digimon-evolution-modal-actions">
          <Button type="button" variant="secondary" size="control" onClick={onClose} disabled={isSaving}>
            {getTexts('GAME_EVOLUTION_CANCEL')}
          </Button>
          <Button type="button" size="control" onClick={handleConfirm} disabled={isSaving || progress < 100}>
            {getTexts('GAME_EVOLUTION_CONFIRM')}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
