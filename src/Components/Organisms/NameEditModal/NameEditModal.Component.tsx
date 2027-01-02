import type { NameEditModalProps } from './NameEditModal.Type'

import { Modal } from '@/DesignSystem/Modal/Index'

import './NameEditModal.Style.css'

export function NameEditModal({
  title,
  children,
  onSave,
  className = 'name-edit-modal'
}: NameEditModalProps) {
  return (
    <Modal label={title}>
      <form
        className={className}
        onSubmit={(event) => {
          event.preventDefault()
          onSave()
        }}
      >
        <h2 className="name-edit-modal-title" data-modal-slot="title">
          {title}
        </h2>
        <div className="name-edit-modal-controls">{children}</div>
      </form>
    </Modal>
  )
}
