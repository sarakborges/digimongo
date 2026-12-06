export type SpawnPeriod = 'dawn' | 'day' | 'dusk' | 'night'

export type SpawnContext = {
  habitatId?: string
  period?: SpawnPeriod
  weatherId?: string
  seasonId?: string
  eventIds?: string[]
  nestSpeciesId?: string
}
