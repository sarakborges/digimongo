import type { CapturedDigimon } from '@/Types/Index'

export type DigimonTrainingPanelActionProps = {
  digimon: CapturedDigimon
  canTrain: boolean
  buttonLabel: string
  onTrain: () => Promise<boolean>
}
