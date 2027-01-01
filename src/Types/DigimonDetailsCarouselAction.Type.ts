import type { DigimonEvolutionSelection } from './DigimonPattern.Type'

export type DigimonDetailsCarouselAction =
  | { type: 'train' }
  | {
      type: 'evolve'
      patternId: string
      composition: DigimonEvolutionSelection[]
    }
  | { type: 'request-rename' }
