import type { CapturedDigimon } from '../../../../Types'

export type DigimonTrainingPanelProps = {
  digimon: CapturedDigimon
  onTrain: () => Promise<boolean>
}
