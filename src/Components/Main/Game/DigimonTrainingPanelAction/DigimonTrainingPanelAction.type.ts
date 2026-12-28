import type { CapturedDigimon } from '../../../../Types'

export type DigimonTrainingPanelActionProps = {
  digimon: CapturedDigimon
  canTrain: boolean
  buttonLabel: string
  onTrain: () => Promise<boolean>
}
