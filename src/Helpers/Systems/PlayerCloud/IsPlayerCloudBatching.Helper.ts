import { playerCloudPersistenceState } from './PlayerCloudPersistence.State'

export function isPlayerCloudBatching(): boolean {
  return playerCloudPersistenceState.batchDepth > 0
}
