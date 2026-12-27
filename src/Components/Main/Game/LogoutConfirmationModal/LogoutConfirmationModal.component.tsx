import { Modal } from '@/DesignSystem/Modal'
import { GameConfirmationButtons } from '@/Components/Main/Game/GameConfirmationButtons'
import type { LogoutConfirmationModalProps } from '@/Components/Main/Game/LogoutConfirmationModal/LogoutConfirmationModal.type'

import { getTexts } from '@/Helpers/Language'

import '@/Components/Main/Game/LogoutConfirmationModal/LogoutConfirmationModal.style.css'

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
        <GameConfirmationButtons
          cancelLabel={getTexts('GAME_MENU_LOGOUT_CANCEL_LABEL')}
          confirmLabel={getTexts('GAME_MENU_LOGOUT_CONFIRM_LABEL')}
          onCancel={onCancel}
          onConfirm={onConfirm}
        />
      </div>
    </Modal>
  )
}
