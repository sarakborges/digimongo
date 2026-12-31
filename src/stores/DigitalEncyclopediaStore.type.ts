export type DigitalEncyclopediaStoreState = {
  selectedSpeciesId: string | null
  selectSpecies: (speciesId: string | null) => void
  reset: () => void
}
