import type {
  DigimonSpecies,
  DigitalEncyclopediaSortMethod
} from '../../../../Types'

export type DigitalEncyclopediaScreenContentProps = {
  allSpeciesList: DigimonSpecies[]
  selectedSpecies?: DigimonSpecies
  sortMethod: DigitalEncyclopediaSortMethod
  viewFormat: 'table' | 'list'
  onSelectSpecies: (speciesId: string) => void
}
