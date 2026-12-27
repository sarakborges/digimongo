import type { CSSProperties, TransitionEventHandler } from 'react'

import type {
  CapturedDigimon,
  DigimonCollectionSortMethod,
  DigimonSpecies,
  PlayerDigitama
} from '@/Types'

export type DigimonCollectionScreenContentProps = {
  activeTab: 'digimons' | 'digitamas'
  displayFormat: 'table' | 'list'
  collectionCount: number
  searchTerm: string
  visibleDigimons: CapturedDigimon[]
  sortMethod: DigimonCollectionSortMethod
  digitamas: PlayerDigitama[]
  speciesById: Record<string, DigimonSpecies>
  pageStyle: CSSProperties
  interactionState?: 'dragging' | 'settling'
  targetIndex?: number
  onTransitionEnd: TransitionEventHandler<HTMLDivElement>
  onSearchChange: (value: string) => void
  onSelect: (digimon: CapturedDigimon) => void
}
