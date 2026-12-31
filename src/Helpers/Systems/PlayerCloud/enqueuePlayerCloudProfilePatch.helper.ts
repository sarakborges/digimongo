import type { EditablePlayerProfile } from './PlayerCloudPersistence.type'
import { playerCloudPersistenceState } from './playerCloudPersistence.state'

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
