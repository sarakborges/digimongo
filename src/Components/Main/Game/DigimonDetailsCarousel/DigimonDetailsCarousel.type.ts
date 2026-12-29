import type { CSSProperties, TransitionEventHandler } from 'react'

import type {
  CapturedDigimon,
  DigimonEvolutionSelection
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
  onTrain: () => Promise<boolean>
  onRequestRename: () => void
  onTransitionEnd: TransitionEventHandler<HTMLDivElement>
}
