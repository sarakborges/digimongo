import type { DigimonSpecies } from '../../../../Types'

export type DigitalEncyclopediaGridProps = {
  speciesList: DigimonSpecies[]
  onSelectSpecies: (speciesId: string) => void
}
