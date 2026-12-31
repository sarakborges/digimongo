import { Modal } from '@/DesignSystem/Modal'

import '@/Components/organisms/NameEditModal/NameEditModal.style.css'
import type { NameEditModalProps } from '@/Components/organisms/NameEditModal/NameEditModal.type'

export function NameEditModal({
  title,
  children,
  onSave
}: NameEditModalProps) {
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
        <div className="name-edit-modal-controls">{children}</div>
      </form>
    </Modal>
  )
}
