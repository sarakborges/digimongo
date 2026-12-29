import type {
  DigimonDetailsAction,
  DigimonEvolutionSelection
} from '../../../Types'

type DigimonBackendAction = Exclude<
  DigimonDetailsAction,
  { type: 'request-rename' }
>

export function dispatchDigimonDetailsAction(
  action: DigimonBackendAction,
  onTrain: () => Promise<boolean>,
  onEvolve: (
    patternId: string,
    composition: DigimonEvolutionSelection[]
  ) => Promise<boolean>,
  onRename: (digimonId: string, nickname: string) => Promise<boolean>,
  onDecompose: () => Promise<boolean>
): Promise<boolean> {
  switch (action.type) {
    case 'train':
      return onTrain()
    case 'evolve':
      return onEvolve(action.patternId, action.composition)
    case 'rename':
      return onRename(action.digimonId, action.nickname)
    case 'decompose':
      return onDecompose()
  }
}
