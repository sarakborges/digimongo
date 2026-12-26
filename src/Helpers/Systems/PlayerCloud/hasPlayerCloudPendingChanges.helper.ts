import { playerCloudPersistenceState } from './playerCloudPersistenceState'

export function hasPlayerCloudPendingChanges(): boolean {
  const { batchDepth, pendingPatch } = playerCloudPersistenceState

  return batchDepth > 0 || Object.keys(pendingPatch).length > 0
}
