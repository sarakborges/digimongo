import type { DigimonEvolutionSelection } from './DigimonPattern.type'

export type DigimonDetailsCarouselAction =
  | { type: 'train' }
  | {
      type: 'evolve'
      patternId: string
      composition: DigimonEvolutionSelection[]
    }
  | { type: 'request-rename' }
