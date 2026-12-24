import type { DigimonTrainingConfirmationDetails } from '../DigimonTrainingConfirmationModal'

export type DigimonTrainingPanelActionProps = {
  canTrain: boolean
  buttonLabel: string
  confirmationDetails: DigimonTrainingConfirmationDetails
  onTrain: () => Promise<boolean>
}
