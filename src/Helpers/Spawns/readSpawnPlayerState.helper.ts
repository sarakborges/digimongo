import type { SpawnPlayerState } from '../../Types'
import { getPlayerCloudState } from '../Systems/PlayerCloud/playerCloudStore.helper'
import { normalizeSpawnPlayerEncounter } from './normalizeSpawnPlayerEncounter.helper'

import { SPAWN_PLAYER_STATE_STORAGE_KEY } from '../../Constants/Spawns.constants'

export function readSpawnPlayerState(): SpawnPlayerState {
  const emptyState: SpawnPlayerState = { encounters: {}, dismissed: {} }

  const cloudState = getPlayerCloudState()

  if (cloudState) {
    return cloudState.spawnState
  }

  if (typeof window === 'undefined') {
    return emptyState
  }

  try {
    const storedValue = window.localStorage.getItem(
      SPAWN_PLAYER_STATE_STORAGE_KEY
    )

    if (!storedValue) {
      return emptyState
    }

    const parsedValue: unknown = JSON.parse(storedValue)

    if (
      !parsedValue ||
      typeof parsedValue !== 'object' ||
      Array.isArray(parsedValue)
    ) {
      return emptyState
    }

    const parsedState = parsedValue as Record<string, unknown>
    const encounters: SpawnPlayerState['encounters'] = {}
    const dismissed: SpawnPlayerState['dismissed'] = {}

    if (
      parsedState.encounters &&
      typeof parsedState.encounters === 'object' &&
      !Array.isArray(parsedState.encounters)
    ) {
      Object.entries(parsedState.encounters).forEach(([id, value]) => {
        const encounter = normalizeSpawnPlayerEncounter(value)

        if (encounter) {
          encounters[id] = encounter
        }
      })
    }

    if (
      parsedState.dismissed &&
      typeof parsedState.dismissed === 'object' &&
      !Array.isArray(parsedState.dismissed)
    ) {
      Object.entries(parsedState.dismissed).forEach(([id, expiresAt]) => {
        if (typeof expiresAt === 'number' && Number.isFinite(expiresAt)) {
          dismissed[id] = expiresAt
        }
      })
    }

    return { encounters, dismissed }
  } catch (error) {
    console.error('Could not read local spawn player state.', error)
    return emptyState
  }
}
