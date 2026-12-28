import type { SpawnPlayerEncounter } from './SpawnPlayerEncounter.type'

export type SpawnPlayerState = {
  encounters: Record<string, SpawnPlayerEncounter>
  dismissed: Record<string, number>
}
