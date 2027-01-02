import type { CapturedDigimon, DigimonSpecies } from './Index'

export type GetDigimonTrainingPanelDataProps = {
  digimon: CapturedDigimon
  species?: DigimonSpecies
  digitalEnergy: number
  speciesCodeCount: number
}
