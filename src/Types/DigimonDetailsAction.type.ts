import type { DigimonEvolutionSelection } from './DigimonPattern.type'

export type DigimonDetailsAction =
  | { type: 'train' }
  | {
      type: 'evolve'
      patternId: string
      composition: DigimonEvolutionSelection[]
    }
  | { type: 'rename'; digimonId: string; nickname: string }
  | { type: 'decompose' }
  | { type: 'request-rename' }
