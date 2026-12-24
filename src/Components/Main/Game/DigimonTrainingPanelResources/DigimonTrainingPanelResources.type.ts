import type { DigimonTrainingConfirmationDetails } from '../DigimonTrainingConfirmationModal'

export type DigimonTrainingPanelResourcesProps = Omit<
  DigimonTrainingConfirmationDetails,
  'currentCp' | 'nextCp'
>
