import { Button } from '@/DesignSystem/Button'
import type { GameConfirmationButtonsProps } from '@/Components/Main/Game/GameConfirmationButtons/GameConfirmationButtons.type'
import { FaCheck, FaXmark } from 'react-icons/fa6'

import '@/Components/Main/Game/GameConfirmationButtons/GameConfirmationButtons.style.css'

export function GameConfirmationButtons({
  cancelLabel,
  confirmLabel,
  onCancel,
  onConfirm,
  confirmType = 'button',
  cancelDisabled = false,
  confirmDisabled = false,
  showConfirm = true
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
      {showConfirm && (
        <Button
          type={confirmType}
          size="control"
          aria-label={confirmLabel}
          title={confirmLabel}
          onClick={confirmType === 'button' ? onConfirm : undefined}
          disabled={confirmDisabled}
        >
          <FaCheck aria-hidden="true" />
        </Button>
      )}
    </div>
  )
}
