import { Modal } from '@/DesignSystem/Modal'
import { DigimonTrainingPanelResources } from '@/Components/Main/Game/DigimonTrainingPanelResources'
import { GameConfirmationButtons } from '@/Components/Main/Game/GameConfirmationButtons'
import type { DigimonTrainingConfirmationModalProps } from '@/Components/Main/Game/DigimonTrainingConfirmationModal/DigimonTrainingConfirmationModal.type'

import { getTexts } from '@/Helpers/Language'

import '@/Components/Main/Game/DigimonTrainingConfirmationModal/DigimonTrainingConfirmationModal.style.css'

export function DigimonTrainingConfirmationModal({
  open,
  onCancel,
  onConfirm,
  speciesName,
  currentCp,
  nextCp,
  energyValue,
  energyRequired,
  energyAriaLabel,
  energyInsufficient,
  speciesCodeValue,
  speciesCodeRequired,
  speciesCodeAriaLabel,
  speciesCodeInsufficient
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
          <DigimonTrainingPanelResources
            speciesName={speciesName}
            currentCp={currentCp}
            nextCp={nextCp}
            energyValue={energyValue}
            energyRequired={energyRequired}
            energyAriaLabel={energyAriaLabel}
            energyInsufficient={energyInsufficient}
            speciesCodeValue={speciesCodeValue}
            speciesCodeRequired={speciesCodeRequired}
            speciesCodeAriaLabel={speciesCodeAriaLabel}
            speciesCodeInsufficient={speciesCodeInsufficient}
          />
        </div>
        <GameConfirmationButtons
          cancelLabel={getTexts('GAME_TRAINING_CANCEL_LABEL')}
          confirmLabel={getTexts('GAME_TRAINING_CONFIRM_LABEL')}
          onCancel={onCancel}
          onConfirm={onConfirm}
        />
      </div>
    </Modal>
  )
}
