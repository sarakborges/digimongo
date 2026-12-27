import { GameConfirmationButtons } from '@/Components/Main/Game/GameConfirmationButtons'
import type { DigimonEvolutionModalActionsProps } from '@/Components/Main/Game/DigimonEvolutionModalActions/DigimonEvolutionModalActions.type'

import { getTexts } from '@/Helpers/Language'

import '@/Components/Main/Game/DigimonEvolutionModalActions/DigimonEvolutionModalActions.style.css'

export function DigimonEvolutionModalActions({
  canConfirm,
  isSaving,
  hasError,
  onCancel,
  onConfirm
}: DigimonEvolutionModalActionsProps) {
  const cancelLabel = getTexts('DIGIMON_EVOLUTION_CANCEL')
  const confirmLabel = getTexts('DIGIMON_EVOLUTION_CONFIRM')

  return (
    <div className="digimon-evolution-modal-actions">
      {hasError && (
        <p data-slot="error-message" role="alert">
          {getTexts('DIGIMON_EVOLUTION_ACTION_ERROR')}
        </p>
      )}
      <div className="digimon-evolution-modal-actions-controls">
        {!canConfirm && (
          <p data-slot="requirements-message">
            {getTexts('DIGIMON_EVOLUTION_REQUIRES_100')}
          </p>
        )}
        <GameConfirmationButtons
          cancelLabel={cancelLabel}
          confirmLabel={confirmLabel}
          onCancel={onCancel}
          onConfirm={onConfirm}
          cancelDisabled={isSaving}
          confirmDisabled={isSaving || !canConfirm}
        />
      </div>
    </div>
  )
}
