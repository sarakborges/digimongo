import type { CSSProperties } from 'react'

import type { CapturedDigimon, DigimonSpecies } from './DigimonEncounter.type'

export type DigimonDetailsScreenSwipeDirection = -1 | 1

export type DigimonDetailsScreenPageTurnState = {
  direction: DigimonDetailsScreenSwipeDirection
  progress: number
  status: 'dragging' | 'turning' | 'returning'
}

export type DigimonDetailsScreenPageTurnStyle = CSSProperties & {
  '--page-turn-start-angle'?: string
  '--page-turn-shadow': string
}

export type DigimonDetailsScreenPageProps = {
  digimon: CapturedDigimon
  species?: DigimonSpecies
  idSuffix: string
}

export type DigimonDetailsScreenProps = {
  digimon: CapturedDigimon
  species?: DigimonSpecies
  previousDigimon?: CapturedDigimon
  previousSpecies?: DigimonSpecies
  nextDigimon?: CapturedDigimon
  nextSpecies?: DigimonSpecies
  onBack: () => void
  onDecompose: () => void
  onNavigate: (direction: DigimonDetailsScreenSwipeDirection) => void
  canNavigatePrevious: boolean
  canNavigateNext: boolean
}
