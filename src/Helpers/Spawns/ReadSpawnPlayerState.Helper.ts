import type { SpawnPlayerState } from '@/Types/Index'

export function readSpawnPlayerState(
  cloudSpawnState?: SpawnPlayerState
): SpawnPlayerState {
  return {
    encounters: {},
    dismissed: { ...(cloudSpawnState?.dismissed ?? {}) }
  }
}
