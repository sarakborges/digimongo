import { enqueuePlayerCloudProfilePatch } from './EnqueuePlayerCloudProfilePatch.Helper'
import { flushPlayerCloudPersistence } from './FlushPlayerCloudPersistence.Helper'
import { isPlayerCloudBatching } from './IsPlayerCloudBatching.Helper'
import type { EditablePlayerProfile } from './PlayerCloudPersistence.Type'
import { PlayerCloudRequestError } from './PlayerCloudRequestError.Error'
import { requirePlayerCloudState } from './RequirePlayerCloudState.Helper'
import { setPlayerCloudState } from './SetPlayerCloudState.Helper'

import type { PlayerProfile } from '@/Types/Index'

export async function updatePlayerCloudProfile(
  profile: PlayerProfile
): Promise<void> {
  const currentState = requirePlayerCloudState()

  const profilePatch: EditablePlayerProfile = {
    name: profile.name,
    seenPages: [...profile.seenPages],
    ...(profile.digimonCollectionSort
      ? {
          digimonCollectionSort: {
            method: profile.digimonCollectionSort.method,
            direction: profile.digimonCollectionSort.direction
          }
        }
      : {})
  }

  const previousProfile = currentState.profile
  setPlayerCloudState({
    ...currentState,
    profile: { ...(currentState.profile ?? {}), ...profile }
  })
  enqueuePlayerCloudProfilePatch(profilePatch)

  if (!isPlayerCloudBatching()) {
    try {
      await flushPlayerCloudPersistence()
    } catch (error) {
      const isClientError =
        error instanceof PlayerCloudRequestError &&
        error.status >= 400 &&
        error.status < 500

      if (isClientError) {
        const latestState = requirePlayerCloudState()
        setPlayerCloudState({ ...latestState, profile: previousProfile })
      }

      throw error
    }
  }
}
