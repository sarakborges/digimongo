import type {
  DigimonEvolutionSelection,
  DigimonSpecies
} from '../../../../Types'

export type DigimonEvolutionCardProps = {
  species?: DigimonSpecies
  onSelectSpecies?: (speciesId: string) => void
  onEvolve?: (
    patternId: string,
    composition: DigimonEvolutionSelection[]
  ) => Promise<boolean>
}
