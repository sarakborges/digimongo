import type { DigimonSpecies } from '@/Types/Index'

export type EvolutionTargetProps = {
  species: DigimonSpecies
  onSelect: () => void
}
