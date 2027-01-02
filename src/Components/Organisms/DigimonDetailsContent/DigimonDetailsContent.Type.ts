import type { CapturedDigimon, DigimonEvolutionSelection } from '@/Types/Index'

export type DigimonDetailsContentProps = {
  digimon: CapturedDigimon
  onEvolve?: (
    patternId: string,
    composition: DigimonEvolutionSelection[]
  ) => Promise<boolean>
  onTrain: () => Promise<boolean>
  onRequestRename?: () => void
}
