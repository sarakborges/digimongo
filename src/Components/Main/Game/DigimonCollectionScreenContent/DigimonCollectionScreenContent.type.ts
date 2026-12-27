import type { CSSProperties, TransitionEventHandler } from 'react'

import type {
  CapturedDigimon,
  DigimonSpecies,
  PlayerDigitama
} from '../../../../Types'

export type DigimonCollectionScreenContentProps = {
  activeTab: 'digimons' | 'digitamas'
  displayFormat: 'table' | 'list'
  collectionCount: number
  searchTerm: string
  visibleDigimons: CapturedDigimon[]
  digitamas: PlayerDigitama[]
  speciesById: Record<string, DigimonSpecies>
  pageStyle: CSSProperties
  interactionState?: 'dragging' | 'settling'
  onTransitionEnd: TransitionEventHandler<HTMLDivElement>
  onSearchChange: (value: string) => void
  onSelect: (digimon: CapturedDigimon) => void
}
