import type { PlayerProfile } from '../../../Types'
import { PlayerCloudRequestError } from './PlayerCloudRequestError.helper'
import { enqueuePlayerCloudProfilePatch } from './enqueuePlayerCloudProfilePatch.helper'
import { flushPlayerCloudPersistence } from './flushPlayerCloudPersistence.helper'
import { isPlayerCloudBatching } from './isPlayerCloudBatching.helper'
import type { EditablePlayerProfile } from './PlayerCloudPersistence.type'
import { requirePlayerCloudState } from './requirePlayerCloudState.helper'
import { setPlayerCloudState } from './setPlayerCloudState.helper'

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
