import { Button } from '../../../../DesignSystem/Button'
import { Modal } from '../../../../DesignSystem/Modal'
import { FaCheck, FaXmark } from 'react-icons/fa6'
import { DigimonTrainingPanelHeader } from '../DigimonTrainingPanelHeader'
import { DigimonTrainingPanelResources } from '../DigimonTrainingPanelResources'

import { getTexts } from '../../../../Helpers/Language'

import type { DigimonTrainingConfirmationDetails } from './DigimonTrainingConfirmationModal.type'

import './DigimonTrainingConfirmationModal.style.css'

type DigimonTrainingConfirmationModalProps =
  DigimonTrainingConfirmationDetails & {
    open: boolean
    onCancel: () => void
    onConfirm: () => void
  }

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
        <h2>{title}</h2>
        <p>{getTexts('GAME_TRAINING_CONFIRMATION_DESCRIPTION')}</p>
        <div className="digimon-training-confirmation-modal-summary">
          <DigimonTrainingPanelHeader
            currentCp={currentCp}
            nextCp={nextCp}
          />
          <DigimonTrainingPanelResources
            speciesName={speciesName}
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
        <div className="digimon-training-confirmation-modal-actions">
          <Button
            type="button"
            variant="secondary"
            size="control"
            aria-label={getTexts('GAME_TRAINING_CANCEL_LABEL')}
            title={getTexts('GAME_TRAINING_CANCEL_LABEL')}
            onClick={onCancel}
          >
            <FaXmark aria-hidden="true" />
          </Button>
          <Button
            type="button"
            size="control"
            aria-label={getTexts('GAME_TRAINING_CONFIRM_LABEL')}
            title={getTexts('GAME_TRAINING_CONFIRM_LABEL')}
            onClick={onConfirm}
          >
            <FaCheck aria-hidden="true" />
          </Button>
        </div>
      </div>
    </Modal>
  )
}
