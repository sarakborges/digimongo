import { flushPlayerCloudPersistence } from './flushPlayerCloudPersistence.helper'
import { playerCloudPersistenceState } from './playerCloudPersistence.state'

export function retryPlayerCloudPersistence(): void {
  const state = playerCloudPersistenceState
  const version = state.retrySessionVersion
  state.retryTimeout = null
  state.retrySessionVersion = null

  if (version !== state.sessionVersion) return

  void flushPlayerCloudPersistence().catch((error) => {
    console.error('Could not retry player state synchronization.', error)
  })
}
