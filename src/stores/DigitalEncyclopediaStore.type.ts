import type { DigitalEncyclopediaSortMethod } from '@/Types'

export type DigitalEncyclopediaStoreState = {
  selectedSpeciesId: string | null
  sortMethod: DigitalEncyclopediaSortMethod
  selectSpecies: (speciesId: string | null) => void
  setSortMethod: (method: DigitalEncyclopediaSortMethod) => void
  reset: () => void
}
