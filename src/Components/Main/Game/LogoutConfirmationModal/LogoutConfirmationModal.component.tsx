import { Button } from '../../../../DesignSystem/Button'
import { Modal } from '../../../../DesignSystem/Modal'
import type { LogoutConfirmationModalProps } from './LogoutConfirmationModal.type'
import { FaCheck, FaXmark } from 'react-icons/fa6'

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
        <div className="logout-confirmation-modal-actions">
          <Button
            type="button"
            variant="secondary"
            size="control"
            aria-label={getTexts('GAME_MENU_LOGOUT_CANCEL_LABEL')}
            title={getTexts('GAME_MENU_LOGOUT_CANCEL_LABEL')}
            onClick={onCancel}
          >
            <FaXmark aria-hidden="true" />
          </Button>
          <Button
            type="button"
            size="control"
            aria-label={getTexts('GAME_MENU_LOGOUT_CONFIRM_LABEL')}
            title={getTexts('GAME_MENU_LOGOUT_CONFIRM_LABEL')}
            onClick={onConfirm}
          >
            <FaCheck aria-hidden="true" />
          </Button>
        </div>
      </div>
    </Modal>
  )
}
