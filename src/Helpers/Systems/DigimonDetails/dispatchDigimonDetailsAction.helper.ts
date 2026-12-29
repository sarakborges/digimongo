import type {
  DigimonDetailsAction,
  DigimonEvolutionSelection
} from '../../../Types'

export function dispatchDigimonDetailsAction(
  action: DigimonDetailsAction,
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
    default:
      throw new Error('Unsupported Digimon details action')
  }
}
