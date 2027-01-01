import type { DigimonAttack } from './DigimonAttack.Type'
import type { DigimonIVs } from './DigimonEncounter.Type'
import type { SpawnContext } from './SpawnContext.Type'
import type { SpawnSource } from './SpawnSource.Type'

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
