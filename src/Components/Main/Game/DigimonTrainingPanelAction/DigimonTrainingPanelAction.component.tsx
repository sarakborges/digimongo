import { Button } from '../../../../DesignSystem/Button'
import { FaArrowUp } from 'react-icons/fa6'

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
  return (
    <Button
      type="button"
      className="digimon-training-panel-button"
      disabled={!canTrain}
      onClick={onTrain}
      aria-label={buttonLabel}
    >
      {canTrain && <FaArrowUp aria-hidden="true" />}
      <span className="digimon-training-panel-button-label">{buttonLabel}</span>
    </Button>
  )
}
