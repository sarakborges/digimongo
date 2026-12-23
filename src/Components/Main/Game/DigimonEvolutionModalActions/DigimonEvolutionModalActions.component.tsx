import { Button } from '../../../../DesignSystem/Button'

import { getTexts } from '../../../../Helpers/Language'

type DigimonEvolutionModalActionsProps = {
  canConfirm: boolean
  isSaving: boolean
  hasError: boolean
  onCancel: () => void
  onConfirm: () => void
}

export function DigimonEvolutionModalActions({
  canConfirm,
  isSaving,
  hasError,
  onCancel,
  onConfirm
}: DigimonEvolutionModalActionsProps) {
  return (
    <>
      {!canConfirm && <p>{getTexts('DIGIMON_EVOLUTION_REQUIRES_100')}</p>}
      {hasError && (
        <p role="alert">{getTexts('DIGIMON_EVOLUTION_ACTION_ERROR')}</p>
      )}
      <div className="digimon-evolution-modal-actions">
        <Button
          type="button"
          variant="secondary"
          size="control"
          onClick={onCancel}
          disabled={isSaving}
        >
          {getTexts('DIGIMON_EVOLUTION_CANCEL')}
        </Button>
        <Button
          type="button"
          size="control"
          onClick={onConfirm}
          disabled={isSaving || !canConfirm}
        >
          {getTexts('DIGIMON_EVOLUTION_CONFIRM')}
        </Button>
      </div>
    </>
  )
}
