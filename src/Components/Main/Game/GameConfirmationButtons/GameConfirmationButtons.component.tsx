import { FaCheck, FaXmark } from 'react-icons/fa6'

import { Button } from '@/DesignSystem/Button'

import '@/Components/Main/Game/GameConfirmationButtons/GameConfirmationButtons.style.css'
import type { GameConfirmationButtonsProps } from '@/Components/Main/Game/GameConfirmationButtons/GameConfirmationButtons.type'

export function GameConfirmationButtons({
  cancelLabel,
  confirmLabel,
  onCancel,
  onConfirm,
  cancelDisabled = false,
  confirmDisabled = false
}: GameConfirmationButtonsProps) {
  return (
    <div className="game-confirmation-buttons">
      <Button
        type="button"
        variant="secondary"
        size="control"
        aria-label={cancelLabel}
        title={cancelLabel}
        onClick={onCancel}
        disabled={cancelDisabled}
      >
        <FaXmark aria-hidden="true" />
      </Button>
      {onConfirm && (
        <Button
          type="button"
          size="control"
          aria-label={confirmLabel}
          title={confirmLabel}
          onClick={onConfirm}
          disabled={confirmDisabled}
        >
          <FaCheck aria-hidden="true" />
        </Button>
      )}
    </div>
  )
}
