import type { SpawnContext } from './SpawnContext.type'
import type { SpawnSource } from './SpawnSource.type'

export type SpawnInstance = {
  id: string
  spawnPointId: string
  speciesId: string
  latitude: number
  longitude: number
  spawnedAt: number
  expiresAt: number
  source: SpawnSource
  profileVersion: number
  poolVersion: number
  modifierVersions: Record<string, number>
  context: SpawnContext
}
