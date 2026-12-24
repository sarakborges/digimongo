import type { DigimonSpecies } from '../../../../Types'

export type DigitalEncyclopediaListProps = {
  speciesList: DigimonSpecies[]
  searchTerm: string
  viewFormat: 'table' | 'list'
  onSearchChange: (value: string) => void
  onSelectSpecies: (speciesId: string) => void
}
