import type { SpawnPlayerState } from '../../Types'

export function readSpawnPlayerState(
  cloudSpawnState?: SpawnPlayerState
): SpawnPlayerState {
  return {
    encounters: {},
    dismissed: { ...(cloudSpawnState?.dismissed ?? {}) }
  }
}
