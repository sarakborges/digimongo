import { FaCheck, FaXmark } from 'react-icons/fa6'

import { Button } from '@/DesignSystem/Button'

import '@/Components/Main/Game/ConfirmationButtons/ConfirmationButtons.style.css'
import type { ConfirmationButtonsProps } from '@/Components/Main/Game/ConfirmationButtons/ConfirmationButtons.type'

export function ConfirmationButtons({
  cancelLabel,
  confirmLabel,
  onCancel,
  onConfirm,
  cancelDisabled = false,
  confirmDisabled = false
}: ConfirmationButtonsProps) {
  return (
    <div className="confirmation-buttons">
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
