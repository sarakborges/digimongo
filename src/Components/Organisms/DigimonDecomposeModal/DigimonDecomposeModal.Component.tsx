import type { DigimonDecomposeModalProps } from './DigimonDecomposeModal.Type'

import { getTexts } from '@/Helpers/Language/Index'

import { Modal } from '@/DesignSystem/Modal/Index'

import { ConfirmationButtons } from '@/Components/Molecules/ConfirmationButtons/Index'

import './DigimonDecomposeModal.Style.css'

export function DigimonDecomposeModal({
  displayName,
  onCancel,
  onConfirm,
  operationFeedback,
  status
}: DigimonDecomposeModalProps) {
  const isSaving = status === 'saving'
  const hasError = status === 'error'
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
        <ConfirmationButtons
          cancelLabel={cancelLabel}
          confirmLabel={confirmLabel}
          onCancel={isSaving ? undefined : onCancel}
          onConfirm={hasError ? undefined : onConfirm}
          confirmDisabled={isSaving}
        />
      </div>
    </Modal>
  )
}
