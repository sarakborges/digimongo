import type {
  DigimonSpecies,
  DigitalEncyclopediaSortMethod
} from '@/Types'

export type DigitalEncyclopediaScreenContentProps = {
  allSpeciesList: DigimonSpecies[]
  sortMethod: DigitalEncyclopediaSortMethod
  viewFormat: 'table' | 'list'
}
