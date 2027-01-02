import { useState } from 'react'

import type { DigimonTrainingPanelActionProps } from './DigimonTrainingPanelAction.Type'
import { FaArrowUp } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language/Index'
import { useAsyncOperation } from '@/Helpers/Systems/AsyncOperation/Index'

import { Button } from '@/DesignSystem/Button/Index'

import { AsyncOperationFeedback } from '@/Components/Molecules/AsyncOperationFeedback/Index'
import { DigimonTrainingConfirmationModal } from '@/Components/Organisms/DigimonTrainingConfirmationModal/Index'

import './DigimonTrainingPanelAction.Style.css'

export function DigimonTrainingPanelAction({
  digimon,
  canTrain,
  buttonLabel,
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
        errorMessage={
          operation.isRunning
            ? null
            : getTexts('GAME_DETAILS_ACTION_SAVE_ERROR')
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
        fullWidth
        data-control="training-action"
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
        digimon={digimon}
        open={confirmationOpen}
        onCancel={() => setConfirmationOpen(false)}
        onConfirm={handleTrain}
      />
    </>
  )
}
