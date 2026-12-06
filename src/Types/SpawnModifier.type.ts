export type SpawnModifier = {
  id: string
  version: number
  speciesWeightMultipliers: Record<string, number>
  excludedSpeciesIds?: string[]
}
