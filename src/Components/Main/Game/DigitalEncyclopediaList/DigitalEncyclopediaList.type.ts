import type {
  DigimonSpecies,
  DigitalEncyclopediaSortMethod
} from '../../../../Types'

export type DigitalEncyclopediaListProps = {
  allSpeciesList: DigimonSpecies[]
  sortMethod: DigitalEncyclopediaSortMethod
  viewFormat: 'table' | 'list'
  onSelectSpecies: (speciesId: string) => void
  hidden: boolean
}
