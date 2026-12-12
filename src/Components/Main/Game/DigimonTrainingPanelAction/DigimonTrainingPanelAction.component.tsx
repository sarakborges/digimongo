import { Button } from '../../../../DesignSystem/Button'
import { AsyncOperationFeedback } from '../../../Global/AsyncOperationFeedback'
import { FaArrowUp } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'
import { useAsyncOperation } from '../../../../Helpers/Systems/AsyncOperation'

import './DigimonTrainingPanelAction.style.css'

type DigimonTrainingPanelActionProps = {
  canTrain: boolean
  buttonLabel: string
  onTrain: () => Promise<boolean>
}

export function DigimonTrainingPanelAction({
  canTrain,
  buttonLabel,
  onTrain
}: DigimonTrainingPanelActionProps) {
  const operation = useAsyncOperation()

  if (operation.isRunning || operation.hasError) {
    return (
      <AsyncOperationFeedback
        isSaving={operation.isRunning}
        savingMessage={getTexts('GAME_DETAILS_ACTION_SAVING')}
        errorMessage={
          operation.hasError
            ? getTexts('GAME_DETAILS_ACTION_SAVE_ERROR')
            : null
        }
        retryLabel={getTexts('GAME_DETAILS_ACTION_RETRY')}
        onRetry={async () => {
          await operation.retry()
        }}
      />
    )
  }

  return (
    <Button
      type="button"
      className="digimon-training-panel-button"
      disabled={!canTrain}
      onClick={() => operation.run(onTrain)}
      aria-label={buttonLabel}
    >
      {canTrain && <FaArrowUp aria-hidden="true" />}
      <span className="digimon-training-panel-button-label">
        {buttonLabel}
      </span>
    </Button>
  )
}
