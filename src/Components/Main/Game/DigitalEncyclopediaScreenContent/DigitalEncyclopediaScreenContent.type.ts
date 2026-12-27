import type {
  DigimonSpecies,
  DigitalEncyclopediaSortMethod
} from '../../../../Types'

export type DigitalEncyclopediaScreenContentProps = {
  allSpeciesList: DigimonSpecies[]
  speciesById: Record<string, DigimonSpecies>
  selectedSpecies?: DigimonSpecies
  speciesList: DigimonSpecies[]
  sortMethod: DigitalEncyclopediaSortMethod
  searchTerm: string
  viewFormat: 'table' | 'list'
  onSearchChange: (value: string) => void
  onSelectSpecies: (speciesId: string) => void
}
