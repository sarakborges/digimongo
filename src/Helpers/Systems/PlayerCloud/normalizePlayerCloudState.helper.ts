import { normalizeSpawnPlayerState } from '../../Spawns/normalizeSpawnPlayerState.helper'
import { isRecord } from '../../Validation/isRecord.helper'
import { isCapturedDigimon } from '../Collection/IsCapturedDigimon.Helper'
import type { PlayerCloudState } from './PlayerCloudState.type'
import { isPlayerDigitama } from './isPlayerDigitama.helper'
import { normalizePlayerFriendsState } from './normalizePlayerFriendsState.helper'
import { normalizePlayerProfile } from './normalizePlayerProfile.helper'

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
