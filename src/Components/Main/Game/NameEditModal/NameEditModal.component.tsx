import { Input } from '../../../../DesignSystem/Input'
import { Modal } from '../../../../DesignSystem/Modal'
import { ModalConfirmationActions } from '../ModalConfirmationActions'
import type { NameEditModalProps } from './NameEditModal.type'

import './NameEditModal.style.css'

export function NameEditModal({
  open,
  title,
  inputId,
  inputLabel,
  value,
  saveLabel,
  cancelLabel,
  maxLength,
  required,
  onChange,
  onCancel,
  onSave,
  operationFeedback,
  isSaving = false
}: NameEditModalProps) {
  if (!open) return null

  return (
    <Modal label={title}>
      <form
        className="name-edit-modal"
        onSubmit={(event) => {
          event.preventDefault()
          onSave()
        }}
      >
        <h2 className="name-edit-modal-title">{title}</h2>
        <div className="name-edit-modal-controls">
          <Input
            id={inputId}
            label={inputLabel}
            value={value}
            maxLength={maxLength}
            required={required}
            autoComplete="off"
            autoFocus
            disabled={isSaving}
            onChange={(event) => onChange(event.target.value)}
          />
          {operationFeedback}
          <ModalConfirmationActions
            cancelLabel={cancelLabel}
            confirmLabel={saveLabel}
            onCancel={onCancel}
            onConfirm={onSave}
            cancelDisabled={isSaving}
            confirmDisabled={isSaving}
            confirmType="submit"
            layout="end"
          />
        </div>
      </form>
    </Modal>
  )
}
