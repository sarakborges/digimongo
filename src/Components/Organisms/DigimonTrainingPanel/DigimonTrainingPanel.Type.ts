import type { CapturedDigimon } from '@/Types/Index'

export type DigimonTrainingPanelProps = {
  digimon: CapturedDigimon
  onTrain: () => Promise<boolean>
}
