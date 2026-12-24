import { Button } from '../../../../DesignSystem/Button'
import type { ModalConfirmationActionsProps } from './ModalConfirmationActions.type'
import { FaCheck, FaXmark } from 'react-icons/fa6'

import './ModalConfirmationActions.style.css'

export function ModalConfirmationActions({
  cancelLabel,
  confirmLabel,
  onCancel,
  onConfirm,
  cancelDisabled = false,
  confirmDisabled = false,
  showConfirm = true,
  confirmType = 'button',
  layout = 'default'
}: ModalConfirmationActionsProps) {
  return (
    <div className="modal-confirmation-actions" data-layout={layout}>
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
          onClick={onConfirm}
          disabled={confirmDisabled}
        >
          <FaCheck aria-hidden="true" />
        </Button>
      )}
    </div>
  )
}
