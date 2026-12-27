import type {
  DigimonSpecies,
  DigitalEncyclopediaSortMethod
} from '../../../../Types'

export type DigitalEncyclopediaGridProps = {
  speciesList: DigimonSpecies[]
  sortMethod: DigitalEncyclopediaSortMethod
  onSelectSpecies: (speciesId: string) => void
}
