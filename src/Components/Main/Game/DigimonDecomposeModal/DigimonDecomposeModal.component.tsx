import { getTexts } from '@/Helpers/Language'

import { Modal } from '@/DesignSystem/Modal'

import '@/Components/Main/Game/DigimonDecomposeModal/DigimonDecomposeModal.style.css'
import type { DigimonDecomposeModalProps } from '@/Components/Main/Game/DigimonDecomposeModal/DigimonDecomposeModal.type'
import { GameConfirmationButtons } from '@/Components/Main/Game/GameConfirmationButtons'

export function DigimonDecomposeModal({
  open,
  displayName,
  onCancel,
  onConfirm,
  operationFeedback,
  isSaving = false,
  hasError = false
}: DigimonDecomposeModalProps) {
  if (!open) return null

  const title = getTexts('GAME_DETAILS_DECOMPOSE_CONFIRMATION_TITLE', {
    '{{NAME}}': displayName
  })
  const cancelLabel = getTexts('GAME_DETAILS_CANCEL_DECOMPOSE_LABEL', {
    '{{NAME}}': displayName
  })
  const confirmLabel = getTexts('GAME_DETAILS_CONFIRM_DECOMPOSE_LABEL', {
    '{{NAME}}': displayName
  })

  return (
    <Modal label={title}>
      <div className="digimon-details-screen-decompose-modal">
        <h2
          className="digimon-details-screen-nickname-modal-title"
          data-modal-slot="title"
        >
          {title}
        </h2>
        <p
          className="digimon-details-screen-decompose-modal-description"
          data-modal-slot="description"
        >
          {getTexts('GAME_DETAILS_DECOMPOSE_CONFIRMATION_DESCRIPTION')}
        </p>
        {operationFeedback}
        <GameConfirmationButtons
          cancelLabel={cancelLabel}
          confirmLabel={confirmLabel}
          onCancel={onCancel}
          onConfirm={onConfirm}
          cancelDisabled={isSaving}
          confirmDisabled={isSaving}
          showConfirm={!hasError}
        />
      </div>
    </Modal>
  )
}
