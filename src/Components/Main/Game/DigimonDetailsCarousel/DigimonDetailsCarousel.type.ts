import type { CSSProperties, TransitionEventHandler } from 'react'

import type {
  CapturedDigimon,
  DigimonEvolutionSelection,
  SwipeInteractionState
} from '../../../../Types'

export type DigimonDetailsCarouselProps = {
  digimon: CapturedDigimon
  previousDigimon?: CapturedDigimon
  nextDigimon?: CapturedDigimon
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
