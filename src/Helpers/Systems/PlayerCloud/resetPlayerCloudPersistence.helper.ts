import { playerCloudPersistenceState } from './PlayerCloudPersistence.State'

export function resetPlayerCloudPersistence(): void {
  const state = playerCloudPersistenceState
  state.sessionVersion += 1

  if (state.retryTimeout !== null && typeof window !== 'undefined') {
    window.clearTimeout(state.retryTimeout)
  }

  state.pendingPatch = {}
  state.savePromise = null
  state.retryTimeout = null
  state.retrySessionVersion = null
  state.batchDepth = 0
}
