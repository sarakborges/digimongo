import { Input } from '@/DesignSystem/Input'
import { Modal } from '@/DesignSystem/Modal'
import { GameConfirmationButtons } from '@/Components/Main/Game/GameConfirmationButtons'
import type { NameEditModalProps } from '@/Components/Main/Game/NameEditModal/NameEditModal.type'

import '@/Components/Main/Game/NameEditModal/NameEditModal.style.css'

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
        <h2 className="name-edit-modal-title" data-modal-slot="title">
          {title}
        </h2>
        <div className="name-edit-modal-controls">
          <Input
            id={inputId}
            label={inputLabel}
            value={value}
            variant="modal"
            maxLength={maxLength}
            required={required}
            autoComplete="off"
            autoFocus
            disabled={isSaving}
            onChange={(event) => onChange(event.target.value)}
          />
          {operationFeedback}
          <GameConfirmationButtons
            cancelLabel={cancelLabel}
            confirmLabel={saveLabel}
            onCancel={onCancel}
            confirmType="submit"
            cancelDisabled={isSaving}
            confirmDisabled={isSaving}
          />
        </div>
      </form>
    </Modal>
  )
}
