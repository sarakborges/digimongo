import type { EditablePlayerProfile } from './PlayerCloudPersistence.type'
import { playerCloudPersistenceState } from './playerCloudPersistenceState'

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
