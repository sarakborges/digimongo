import { playerCloudPersistenceState } from './playerCloudPersistence.state'

export function isPlayerCloudBatching(): boolean {
  return playerCloudPersistenceState.batchDepth > 0
}
