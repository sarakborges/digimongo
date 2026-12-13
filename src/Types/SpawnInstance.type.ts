import type { DigimonAttack } from './DigimonAttack.type'
import type { DigimonIVs } from './DigimonEncounter.type'
import type { SpawnContext } from './SpawnContext.type'
import type { SpawnSource } from './SpawnSource.type'

export type SpawnEncounterData = {
  level: number
  ivs: DigimonIVs
  fastAttack: DigimonAttack
  chargedAttack: DigimonAttack
}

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
  encounter?: SpawnEncounterData
}
