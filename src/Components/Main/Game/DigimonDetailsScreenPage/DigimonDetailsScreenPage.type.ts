import type {
  CapturedDigimon,
  DigimonEvolutionSelection,
  DigimonSpecies
} from '../../../../Types'

export type DigimonDetailsScreenPageProps = {
  digimon: CapturedDigimon
  species?: DigimonSpecies
  idSuffix: string
  digitalEnergy: number
  speciesCodes: Record<string, number>
  fieldCodes: Record<string, number>
  attributeCodes: Record<string, number>
  itemQuantities: Record<string, number>
  onEvolve?: (
    patternId: string,
    composition: DigimonEvolutionSelection[]
  ) => Promise<boolean>
  onTrain: () => Promise<boolean>
  onRequestRename?: () => void
}
