import { FaCheck, FaXmark } from 'react-icons/fa6'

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
  const cancelLabel = getTexts('DIGIMON_EVOLUTION_CANCEL')
  const confirmLabel = getTexts('DIGIMON_EVOLUTION_CONFIRM')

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
          aria-label={cancelLabel}
          title={cancelLabel}
          onClick={onCancel}
          disabled={isSaving}
        >
          <FaXmark aria-hidden="true" />
        </Button>
        <Button
          type="button"
          size="control"
          aria-label={confirmLabel}
          title={confirmLabel}
          onClick={onConfirm}
          disabled={isSaving || !canConfirm}
        >
          <FaCheck aria-hidden="true" />
        </Button>
      </div>
    </>
  )
}
