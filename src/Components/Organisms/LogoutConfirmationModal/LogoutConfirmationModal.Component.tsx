import type { LogoutConfirmationModalProps } from './LogoutConfirmationModal.Type'

import { getTexts } from '@/Helpers/Language/Index'

import { Modal } from '@/DesignSystem/Modal/Index'

import { ConfirmationButtons } from '@/Components/Molecules/ConfirmationButtons/Index'

import './LogoutConfirmationModal.Style.css'

export function LogoutConfirmationModal({
  open,
  onCancel,
  onConfirm
}: LogoutConfirmationModalProps) {
  if (!open) return null

  const title = getTexts('GAME_MENU_LOGOUT_CONFIRMATION_TITLE')

  return (
    <Modal label={title} descriptionId="logout-confirmation-description">
      <div className="logout-confirmation-modal">
        <h2 data-slot="title" data-modal-slot="title">
          {title}
        </h2>
        <p
          id="logout-confirmation-description"
          data-slot="description"
          data-modal-slot="description"
        >
          {getTexts('GAME_MENU_LOGOUT_CONFIRMATION_DESCRIPTION')}
        </p>
        <ConfirmationButtons
          cancelLabel={getTexts('GAME_MENU_LOGOUT_CANCEL_LABEL')}
          confirmLabel={getTexts('GAME_MENU_LOGOUT_CONFIRM_LABEL')}
          onCancel={onCancel}
          onConfirm={onConfirm}
        />
      </div>
    </Modal>
  )
}
