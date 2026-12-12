import type { SpawnPlayerState } from '../../Types'
import { getPlayerCloudState } from '../Systems/PlayerCloud/playerCloudStore.helper'

export function readSpawnPlayerState(): SpawnPlayerState {
  const cloudState = getPlayerCloudState()

  return {
    encounters: {},
    dismissed: { ...(cloudState?.spawnState.dismissed ?? {}) }
  }
}
