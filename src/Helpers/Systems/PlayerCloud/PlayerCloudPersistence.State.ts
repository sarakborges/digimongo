import type { PlayerCloudPersistenceState } from './PlayerCloudPersistence.type'

export const playerCloudPersistenceState: PlayerCloudPersistenceState = {
  pendingPatch: {},
  savePromise: null,
  retryTimeout: null,
  retrySessionVersion: null,
  batchDepth: 0,
  sessionVersion: 0
}
