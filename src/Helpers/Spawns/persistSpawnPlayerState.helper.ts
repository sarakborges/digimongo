import type { SpawnPlayerState } from '../../Types'

import { SPAWN_PLAYER_STATE_STORAGE_KEY } from '../../Constants/Spawns.constants'

export function persistSpawnPlayerState(state: SpawnPlayerState) {
  try {
    window.localStorage.setItem(
      SPAWN_PLAYER_STATE_STORAGE_KEY,
      JSON.stringify(state)
    )
  } catch (error) {
    console.error('Could not save local spawn player state.', error)
  }
}
