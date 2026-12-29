import type { CapturedDigimon } from './DigimonEncounter.type'
import type { DigimonEvolutionSelection } from './DigimonPattern.type'
import type { SwipeDirection } from './Swipe.type'

export type DigimonDetailsScreenSwipeDirection = SwipeDirection

export type DigimonDetailsScreenProps = {
  digimon: CapturedDigimon
  previousDigimon?: CapturedDigimon
  nextDigimon?: CapturedDigimon
  onEvolve: (
    patternId: string,
    composition: DigimonEvolutionSelection[]
  ) => Promise<boolean>
  onBack: () => void
  onDecompose: () => Promise<boolean>
  onNavigate: (direction: DigimonDetailsScreenSwipeDirection) => void
  onTrain: () => Promise<boolean>
  onRename: (digimonId: string, nickname: string) => Promise<boolean>
  canNavigatePrevious: boolean
  canNavigateNext: boolean
}
