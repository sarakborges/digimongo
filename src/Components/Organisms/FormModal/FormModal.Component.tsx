import type { FormModalProps } from './FormModal.Type'

import { Modal } from '@/DesignSystem/Modal/Index'

import './FormModal.Style.css'

export function FormModal({
  title,
  children,
  onSave,
  className = 'form-modal'
}: FormModalProps) {
  return (
    <Modal label={title}>
      <form
        className={className}
        onSubmit={(event) => {
          event.preventDefault()
          onSave()
        }}
      >
        <h2 className="form-modal-title" data-modal-slot="title">
          {title}
        </h2>
        <div className="form-modal-controls">{children}</div>
      </form>
    </Modal>
  )
}
