import type { CapturedDigimon, DigimonSpecies } from './DigimonEncounter.type'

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

export type DigimonDetailsScreenPageProps = {
  digimon: CapturedDigimon
  species?: DigimonSpecies
  idSuffix: string
  digitalEnergy: number
  speciesCodes: Record<string, number>
  onTrain: () => void
  onRename?: (digimonId: string, nickname: string) => void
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
  onBack: () => void
  onDecompose: () => void
  onNavigate: (direction: DigimonDetailsScreenSwipeDirection) => void
  onTrain: () => void
  onRename: (digimonId: string, nickname: string) => void
  canNavigatePrevious: boolean
  canNavigateNext: boolean
}
