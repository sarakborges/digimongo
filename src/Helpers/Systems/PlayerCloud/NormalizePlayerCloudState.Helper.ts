import { isPlayerDigitama } from './IsPlayerDigitama.Helper'
import { normalizePlayerFriendsState } from './NormalizePlayerFriendsState.Helper'
import { normalizePlayerProfile } from './NormalizePlayerProfile.Helper'
import type { PlayerCloudState } from './PlayerCloudState.Type'

import { normalizeSpawnPlayerState } from '@/Helpers/Spawns/NormalizeSpawnPlayerState.Helper'
import { isCapturedDigimon } from '@/Helpers/Systems/Collection/IsCapturedDigimon.Helper'
import { isRecord } from '@/Helpers/Validation/IsRecord.Helper'

export function normalizePlayerCloudState(value: unknown): PlayerCloudState {
  const response = isRecord(value) ? value : {}
  const storedState = isRecord(response.state) ? response.state : response

  return {
    profile: normalizePlayerProfile(storedState.profile),
    collection: Array.isArray(storedState.collection)
      ? storedState.collection.filter(isCapturedDigimon)
      : [],
    digitamas: Array.isArray(storedState.digitamas)
      ? storedState.digitamas.filter(isPlayerDigitama)
      : [],
    inventory: [],
    inventoryStatus: 'loading',
    spawnState: normalizeSpawnPlayerState(storedState.spawnState),
    friends: normalizePlayerFriendsState(
      response.friends ?? storedState.friends
    )
  }
}
