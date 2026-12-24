import type { DigimonSpecies } from '../../../../Types'

export type DigitalEncyclopediaEntryProps = {
  species: DigimonSpecies
  onSelect: (speciesId: string) => void
}
