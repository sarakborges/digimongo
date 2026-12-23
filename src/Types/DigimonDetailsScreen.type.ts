import type { CapturedDigimon, DigimonSpecies } from './DigimonEncounter.type'
import type { DigimonEvolutionSelection } from './DigimonPattern.type'

export type DigimonDetailsScreenSwipeDirection = -1 | 1

export type DigimonDetailsScreenCarouselState = {
  offsetX: number
  direction: DigimonDetailsScreenSwipeDirection | null
  status: 'dragging' | 'settling'
}

export type DigimonDetailsScreenDragStart = {
  x: number
  y: number
  width: number
  pointerId: number
}

export type DigimonDetailsScreenProps = {
  digimon: CapturedDigimon
  species?: DigimonSpecies
  previousDigimon?: CapturedDigimon
  previousSpecies?: DigimonSpecies
  nextDigimon?: CapturedDigimon
  nextSpecies?: DigimonSpecies
  digitalEnergy: number
  speciesCodes: Record<string, number>
  fieldCodes: Record<string, number>
  attributeCodes: Record<string, number>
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
