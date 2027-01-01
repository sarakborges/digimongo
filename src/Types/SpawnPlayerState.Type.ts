import type { SpawnPlayerEncounter } from './SpawnPlayerEncounter.Type'

export type SpawnPlayerState = {
  encounters: Record<string, SpawnPlayerEncounter>
  dismissed: Record<string, number>
}
