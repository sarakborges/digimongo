import { useState } from 'react'

import { FaArrowUp } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'
import { useAsyncOperation } from '@/Helpers/Systems/AsyncOperation'

import { Button } from '@/DesignSystem/Button'

import { AsyncOperationFeedback } from '@/Components/Global/AsyncOperationFeedback'
import { DigimonTrainingConfirmationModal } from '@/Components/Main/Game/DigimonTrainingConfirmationModal'
import '@/Components/Main/Game/DigimonTrainingPanelAction/DigimonTrainingPanelAction.style.css'
import type { DigimonTrainingPanelActionProps } from '@/Components/Main/Game/DigimonTrainingPanelAction/DigimonTrainingPanelAction.type'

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
        variant="training-action"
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
