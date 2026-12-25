import type {
  DigimonEvolutionResources,
  DigimonEvolutionSelection,
  DigimonSpecies
} from '../../../../Types'

export type DigimonEvolutionCardProps = {
  species?: DigimonSpecies
  resources?: DigimonEvolutionResources
  title?: string
  onSelectSpecies?: (speciesId: string) => void
  onEvolve?: (
    patternId: string,
    composition: DigimonEvolutionSelection[]
  ) => Promise<boolean>
}
