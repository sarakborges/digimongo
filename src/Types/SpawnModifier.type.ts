export type SpawnModifier = {
  id: string
  speciesWeightMultipliers: Record<string, number>
  excludedSpeciesIds?: string[]
}
