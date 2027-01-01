import type { DigitalEncyclopediaSortMethod } from '@/Types/Index'

export type DigitalEncyclopediaStoreState = {
  selectedSpeciesId: string | null
  sortMethod: DigitalEncyclopediaSortMethod
  viewFormat: 'list' | 'table'
  selectSpecies: (speciesId: string | null) => void
  setSortMethod: (method: DigitalEncyclopediaSortMethod) => void
  setViewFormat: (format: 'list' | 'table') => void
  reset: () => void
}
