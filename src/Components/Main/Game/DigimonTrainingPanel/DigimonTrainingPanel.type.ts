import type { CapturedDigimon, DigimonSpecies } from '../../../../Types'

export type DigimonTrainingPanelProps = {
  digimon: CapturedDigimon
  species?: DigimonSpecies
  digitalEnergy: number
  speciesCodeCount: number
  onTrain: () => Promise<boolean>
}
