import { useState } from 'react'

import { FaArrowUp } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'
import { useAsyncOperation } from '@/Helpers/Systems/AsyncOperation'

import { Button } from '@/DesignSystem/Button'

import { AsyncOperationFeedback } from '@/Components/molecules/AsyncOperationFeedback/Index'
import { DigimonTrainingConfirmationModal } from '@/Components/organisms/DigimonTrainingConfirmationModal/Index'
import '@/Components/organisms/DigimonTrainingPanelAction/DigimonTrainingPanelAction.Style.css'
import type { DigimonTrainingPanelActionProps } from '@/Components/organisms/DigimonTrainingPanelAction/DigimonTrainingPanelAction.Type'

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
        digimon={digimon}
        open={confirmationOpen}
        onCancel={() => setConfirmationOpen(false)}
        onConfirm={handleTrain}
      />
    </>
  )
}
