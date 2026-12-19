import { useState } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { AsyncOperationFeedback } from '../../../Global/AsyncOperationFeedback'
import {
  type DigimonTrainingConfirmationDetails,
  DigimonTrainingConfirmationModal
} from '../DigimonTrainingConfirmationModal'
import { FaArrowUp } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'
import { useAsyncOperation } from '../../../../Helpers/Systems/AsyncOperation'

import './DigimonTrainingPanelAction.style.css'

type DigimonTrainingPanelActionProps = {
  canTrain: boolean
  buttonLabel: string
  confirmationDetails: DigimonTrainingConfirmationDetails
  onTrain: () => Promise<boolean>
}

export function DigimonTrainingPanelAction({
  canTrain,
  buttonLabel,
  confirmationDetails,
  onTrain
}: DigimonTrainingPanelActionProps) {
  const operation = useAsyncOperation()
  const [confirmationOpen, setConfirmationOpen] = useState(false)

  const handleTrain = () => {
    setConfirmationOpen(false)
    void operation.run(onTrain)
  }
  const handleRetry = async () => {
    await operation.retry()
  }

  if (operation.isRunning || operation.hasError) {
    return (
      <AsyncOperationFeedback
        isSaving={operation.isRunning}
        savingMessage={getTexts('GAME_DETAILS_ACTION_SAVING')}
        errorMessage={
          operation.hasError ? getTexts('GAME_DETAILS_ACTION_SAVE_ERROR') : null
        }
        retryLabel={getTexts('GAME_DETAILS_ACTION_RETRY')}
        onRetry={handleRetry}
      />
    )
  }

  return (
    <>
      <Button
        type="button"
        className="digimon-training-panel-button"
        disabled={!canTrain}
        onClick={() => setConfirmationOpen(true)}
        aria-label={buttonLabel}
      >
        {canTrain && <FaArrowUp aria-hidden="true" />}
        <span className="digimon-training-panel-button-label">
          {buttonLabel}
        </span>
      </Button>
      <DigimonTrainingConfirmationModal
        open={confirmationOpen}
        {...confirmationDetails}
        onCancel={() => setConfirmationOpen(false)}
        onConfirm={handleTrain}
      />
    </>
  )
}
