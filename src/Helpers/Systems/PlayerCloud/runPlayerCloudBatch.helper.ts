import { flushPlayerCloudPersistence } from './flushPlayerCloudPersistence.helper'
import { playerCloudPersistenceState } from './PlayerCloudPersistence.State'

export async function runPlayerCloudBatch<Result>(
  operation: () => Result | Promise<Result>
): Promise<Result> {
  const state = playerCloudPersistenceState
  const version = state.sessionVersion
  state.batchDepth += 1

  try {
    return await operation()
  } finally {
    if (version === state.sessionVersion) {
      state.batchDepth -= 1

      if (state.batchDepth === 0) {
        await flushPlayerCloudPersistence()
      }
    }
  }
}
