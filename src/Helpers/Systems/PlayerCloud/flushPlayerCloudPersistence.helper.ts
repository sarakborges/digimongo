import { getPlayerCloudState } from './GetPlayerCloudState.Helper'
import { playerCloudPersistenceState } from './playerCloudPersistence.state'
import { runPlayerCloudSaveCycle } from './runPlayerCloudSaveCycle.helper'

export async function flushPlayerCloudPersistence(): Promise<void> {
  const state = playerCloudPersistenceState
  const version = state.sessionVersion

  if (!getPlayerCloudState() || Object.keys(state.pendingPatch).length === 0) {
    return
  }

  if (state.savePromise) {
    await state.savePromise

    if (version !== state.sessionVersion) return

    if (
      Object.keys(state.pendingPatch).length > 0 &&
      state.retryTimeout === null
    ) {
      await flushPlayerCloudPersistence()
    }

    return
  }

  if (state.retryTimeout !== null && typeof window !== 'undefined') {
    window.clearTimeout(state.retryTimeout)
    state.retryTimeout = null
    state.retrySessionVersion = null
  }

  const currentSavePromise = runPlayerCloudSaveCycle(version)
  state.savePromise = currentSavePromise

  try {
    await currentSavePromise
  } finally {
    if (state.savePromise === currentSavePromise) {
      state.savePromise = null
    }
  }
}
