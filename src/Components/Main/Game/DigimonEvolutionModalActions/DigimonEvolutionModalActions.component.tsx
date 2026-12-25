import { GameConfirmationButtons } from '../GameConfirmationButtons'
import type { DigimonEvolutionModalActionsProps } from './DigimonEvolutionModalActions.type'

import { getTexts } from '../../../../Helpers/Language'

import './DigimonEvolutionModalActions.style.css'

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
    <>
      {hasError && (
        <p role="alert">{getTexts('DIGIMON_EVOLUTION_ACTION_ERROR')}</p>
      )}
      <div className="digimon-evolution-modal-actions">
        {!canConfirm && <p>{getTexts('DIGIMON_EVOLUTION_REQUIRES_100')}</p>}
        <GameConfirmationButtons
          cancelLabel={cancelLabel}
          confirmLabel={confirmLabel}
          onCancel={onCancel}
          onConfirm={onConfirm}
          cancelDisabled={isSaving}
          confirmDisabled={isSaving || !canConfirm}
        />>
      </div>
    </>
  )
}
