import type { SpawnContext } from './SpawnContext.type'

export type SpawnModifier = {
  id: string
  version: number
  conditions?: Partial<SpawnContext>
  speciesWeightMultipliers: Record<string, number>
  excludedSpeciesIds?: string[]
}
