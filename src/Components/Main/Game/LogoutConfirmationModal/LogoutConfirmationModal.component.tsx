import { Modal } from '../../../../DesignSystem/Modal'
import { ModalConfirmationActions } from '../ModalConfirmationActions'
import type { LogoutConfirmationModalProps } from './LogoutConfirmationModal.type'

import { getTexts } from '../../../../Helpers/Language'

import './LogoutConfirmationModal.style.css'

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
        <h2>{title}</h2>
        <p id="logout-confirmation-description">
          {getTexts('GAME_MENU_LOGOUT_CONFIRMATION_DESCRIPTION')}
        </p>
        <ModalConfirmationActions
          cancelLabel={getTexts('GAME_MENU_LOGOUT_CANCEL_LABEL')}
          confirmLabel={getTexts('GAME_MENU_LOGOUT_CONFIRM_LABEL')}
          onCancel={onCancel}
          onConfirm={onConfirm}
        />
      </div>
    </Modal>
  )
}
