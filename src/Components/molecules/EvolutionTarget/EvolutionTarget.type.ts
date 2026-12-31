import type { DigimonSpecies } from '../../../../Types'

export type EvolutionTargetProps = {
  species: DigimonSpecies
  onSelect: () => void
}
