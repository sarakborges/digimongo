import { Button } from '../../../../DesignSystem/Button'
import { Input } from '../../../../DesignSystem/Input'
import { Modal } from '../../../../DesignSystem/Modal'
import { FaCheck, FaXmark } from 'react-icons/fa6'

import './NameEditModal.style.css'

type NameEditModalProps = {
  open: boolean
  title: string
  inputId: string
  inputLabel: string
  value: string
  saveLabel: string
  cancelLabel: string
  maxLength?: number
  required?: boolean
  onChange: (value: string) => void
  onCancel: () => void
  onSave: () => void
}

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
  onSave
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
            onChange={(event) => onChange(event.target.value)}
          />
          <div className="name-edit-modal-actions">
            <Button
              type="button"
              variant="secondary"
              className="game-control-button"
              aria-label={cancelLabel}
              title={cancelLabel}
              onClick={onCancel}
            >
              <FaXmark aria-hidden="true" />
            </Button>
            <Button
              type="submit"
              className="game-control-button"
              aria-label={saveLabel}
              title={saveLabel}
            >
              <FaCheck aria-hidden="true" />
            </Button>
          </div>
        </div>
      </form>
    </Modal>
  )
}
