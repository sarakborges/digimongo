import type { DigimonSpecies } from '../../../../Types'

export type DigitalEncyclopediaDetailProps = {
  species: DigimonSpecies
  onSelectSpecies: (speciesId: string) => void
}
