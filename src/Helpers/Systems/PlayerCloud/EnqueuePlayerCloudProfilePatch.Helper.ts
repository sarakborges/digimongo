import { playerCloudPersistenceState } from './PlayerCloudPersistence.State'
import type { EditablePlayerProfile } from './PlayerCloudPersistence.Type'

export function enqueuePlayerCloudProfilePatch(
  profile: EditablePlayerProfile
): void {
  const { pendingPatch } = playerCloudPersistenceState

  playerCloudPersistenceState.pendingPatch = {
    profile: {
      ...(pendingPatch.profile ?? {}),
      ...profile
    }
  }
}
