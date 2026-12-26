import { retryPlayerCloudPersistence } from './retryPlayerCloudPersistence.helper'
import { playerCloudPersistenceState } from './playerCloudPersistenceState'

export function schedulePlayerCloudPersistenceRetry(version: number): void {
  const state = playerCloudPersistenceState

  if (
    state.retryTimeout !== null ||
    typeof window === 'undefined' ||
    version !== state.sessionVersion
  ) {
    return
  }

  state.retrySessionVersion = version
  state.retryTimeout = window.setTimeout(retryPlayerCloudPersistence, 30000)
}
