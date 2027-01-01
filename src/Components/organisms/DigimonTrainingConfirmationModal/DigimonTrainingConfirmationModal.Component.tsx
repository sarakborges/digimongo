import { getTexts } from '@/Helpers/Language'

import { Modal } from '@/DesignSystem/Modal/Index'

import '@/Components/organisms/DigimonTrainingConfirmationModal/DigimonTrainingConfirmationModal.Style.css'
import type { DigimonTrainingConfirmationModalProps } from '@/Components/organisms/DigimonTrainingConfirmationModal/DigimonTrainingConfirmationModal.Type'
import { DigimonTrainingPanelResources } from '@/Components/molecules/DigimonTrainingPanelResources/Index'
import { ConfirmationButtons } from '@/Components/molecules/ConfirmationButtons/Index'

export function DigimonTrainingConfirmationModal({
  digimon,
  open,
  onCancel,
  onConfirm
}: DigimonTrainingConfirmationModalProps) {
  if (!open) return null

  const title = getTexts('GAME_TRAINING_CONFIRMATION_TITLE')

  return (
    <Modal label={title}>
      <div className="digimon-training-confirmation-modal">
        <p data-slot="description" data-modal-slot="description">
          {getTexts('GAME_TRAINING_CONFIRMATION_DESCRIPTION')}
        </p>
        <div className="digimon-training-confirmation-modal-summary">
          <DigimonTrainingPanelResources digimon={digimon} />
        </div>
        <ConfirmationButtons
          cancelLabel={getTexts('GAME_TRAINING_CANCEL_LABEL')}
          confirmLabel={getTexts('GAME_TRAINING_CONFIRM_LABEL')}
          onCancel={onCancel}
          onConfirm={onConfirm}
        />
      </div>
    </Modal>
  )
}
