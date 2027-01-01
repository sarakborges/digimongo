import { playerCloudPersistenceState } from './playerCloudPersistence.state'

export function hasPlayerCloudPendingChanges(): boolean {
  const { batchDepth, pendingPatch } = playerCloudPersistenceState

  return batchDepth > 0 || Object.keys(pendingPatch).length > 0
}
