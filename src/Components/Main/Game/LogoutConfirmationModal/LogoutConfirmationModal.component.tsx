import { Button } from '../../../../DesignSystem/Button'
import { Modal } from '../../../../DesignSystem/Modal'
import { FaCheck, FaXmark } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './LogoutConfirmationModal.style.css'

type LogoutConfirmationModalProps = {
  open: boolean
  onCancel: () => void
  onConfirm: () => void
}

export function LogoutConfirmationModal({
  open,
  onCancel,
  onConfirm
}: LogoutConfirmationModalProps) {
  if (!open) return null

  const title = getTexts('GAME_MENU_LOGOUT_CONFIRMATION_TITLE')

  return (
    <Modal
      label={title}
      descriptionId="logout-confirmation-description"
    >
      <div className="logout-confirmation-modal">
        <h2>{title}</h2>
        <p id="logout-confirmation-description">
          {getTexts('GAME_MENU_LOGOUT_CONFIRMATION_DESCRIPTION')}
        </p>
        <div className="logout-confirmation-modal-actions">
          <Button
            type="button"
            variant="secondary"
            className="game-control-button"
            aria-label={getTexts('GAME_MENU_LOGOUT_CANCEL_LABEL')}
            title={getTexts('GAME_MENU_LOGOUT_CANCEL_LABEL')}
            onClick={onCancel}
          >
            <FaXmark aria-hidden="true" />
          </Button>
          <Button
            type="button"
            className="game-control-button"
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
