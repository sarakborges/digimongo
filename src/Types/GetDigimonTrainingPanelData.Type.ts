import type { CapturedDigimon, DigimonSpecies } from './DigimonEncounter.Type'

export type GetDigimonTrainingPanelDataProps = {
  digimon: CapturedDigimon
  species?: DigimonSpecies
  digitalEnergy: number
  speciesCodeCount: number
}
