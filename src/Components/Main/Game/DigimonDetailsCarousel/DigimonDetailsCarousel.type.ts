import type { CSSProperties, TransitionEventHandler } from 'react'

import type {
  CapturedDigimon,
  DigimonEvolutionSelection,
  DigimonSpecies
} from '../../../../Types'

export type DigimonDetailsCarouselProps = {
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
  pageStyle: CSSProperties
  interactionState?: 'dragging' | 'settling'
  onTrain: () => Promise<boolean>
  onRequestRename: () => void
  onTransitionEnd: TransitionEventHandler<HTMLDivElement>
}
