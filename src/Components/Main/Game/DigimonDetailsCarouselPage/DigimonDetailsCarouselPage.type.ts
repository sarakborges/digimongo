import type { CSSProperties, TransitionEventHandler } from 'react'

import type {
  CapturedDigimon,
  DigimonEvolutionSelection,
  DigimonSpecies,
  SwipeInteractionState
} from '../../../../Types'

export type DigimonDetailsCarouselPageProps = {
  digimon: CapturedDigimon
  species?: DigimonSpecies
  position: 'previous' | 'current' | 'next'
  idSuffix: string
  digitalEnergy: number
  speciesCodes: Record<string, number>
  fieldCodes: Record<string, number>
  attributeCodes: Record<string, number>
  onEvolve?: (
    patternId: string,
    composition: DigimonEvolutionSelection[]
  ) => Promise<boolean>
  pageStyle: CSSProperties
  interactionState?: SwipeInteractionState
  onTrain: () => Promise<boolean>
  onRequestRename?: () => void
  onTransitionEnd?: TransitionEventHandler<HTMLDivElement>
}
