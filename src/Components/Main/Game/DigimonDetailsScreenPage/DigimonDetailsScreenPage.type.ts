import type {
  CapturedDigimon,
  DigimonEvolutionSelection
} from '../../../../Types'

export type DigimonDetailsScreenPageProps = {
  digimon: CapturedDigimon
  onEvolve?: (
    patternId: string,
    composition: DigimonEvolutionSelection[]
  ) => Promise<boolean>
  onTrain: () => Promise<boolean>
  onRequestRename?: () => void
}
