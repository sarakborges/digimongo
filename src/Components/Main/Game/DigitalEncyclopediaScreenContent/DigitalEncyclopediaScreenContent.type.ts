import type { DigimonSpecies } from '../../../../Types'

export type DigitalEncyclopediaScreenContentProps = {
  allSpeciesList: DigimonSpecies[]
  speciesById: Record<string, DigimonSpecies>
  selectedSpecies?: DigimonSpecies
  speciesList: DigimonSpecies[]
  searchTerm: string
  viewFormat: 'table' | 'list'
  onSearchChange: (value: string) => void
  onSelectSpecies: (speciesId: string) => void
}
