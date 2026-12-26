import { playerCloudPersistenceState } from './playerCloudPersistenceState'

export function isPlayerCloudBatching(): boolean {
  return playerCloudPersistenceState.batchDepth > 0
}
