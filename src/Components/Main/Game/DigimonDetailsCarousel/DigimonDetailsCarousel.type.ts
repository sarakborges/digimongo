import type { CSSProperties, TransitionEventHandler } from 'react'

import type {
  CapturedDigimon,
  DigimonEvolutionSelection,
  DigimonSpecies,
  SwipeInteractionState
} from '../../../../Types'

export type DigimonDetailsCarouselProps = {
  digimon: CapturedDigimon
  species?: DigimonSpecies
  previousDigimon?: CapturedDigimon
  previousSpecies?: DigimonSpecies
  nextDigimon?: CapturedDigimon
  nextSpecies?: DigimonSpecies
  onEvolve: (
    patternId: string,
    composition: DigimonEvolutionSelection[]
  ) => Promise<boolean>
  pageStyle: CSSProperties
  interactionState?: SwipeInteractionState
  onTrain: () => Promise<boolean>
  onRequestRename: () => void
  onTransitionEnd: TransitionEventHandler<HTMLDivElement>
}
