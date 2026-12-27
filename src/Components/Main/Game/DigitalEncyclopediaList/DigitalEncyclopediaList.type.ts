import type {
  DigimonSpecies,
  DigitalEncyclopediaSortMethod
} from '../../../../Types'

export type DigitalEncyclopediaListProps = {
  speciesList: DigimonSpecies[]
  sortMethod: DigitalEncyclopediaSortMethod
  searchTerm: string
  viewFormat: 'table' | 'list'
  onSearchChange: (value: string) => void
  onSelectSpecies: (speciesId: string) => void
}
