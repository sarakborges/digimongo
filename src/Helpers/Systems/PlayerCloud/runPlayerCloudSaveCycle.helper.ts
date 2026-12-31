import { PlayerCloudRequestError } from './PlayerCloudRequestError.error'
import { persistPlayerCloudPatch } from './persistPlayerCloudPatch.helper'
import { playerCloudPersistenceState } from './playerCloudPersistence.state'
import { schedulePlayerCloudPersistenceRetry } from './schedulePlayerCloudPersistenceRetry.helper'

export async function runPlayerCloudSaveCycle(version: number): Promise<void> {
  const state = playerCloudPersistenceState

  while (
    version === state.sessionVersion &&
    Object.keys(state.pendingPatch).length > 0
  ) {
    const patch = state.pendingPatch
    state.pendingPatch = {}

    try {
      await persistPlayerCloudPatch(patch)
    } catch (error) {
      if (version === state.sessionVersion) {
        const isClientError =
          error instanceof PlayerCloudRequestError &&
          error.status >= 400 &&
          error.status < 500

        if (isClientError) {
          if (Object.keys(state.pendingPatch).length > 0) {
            schedulePlayerCloudPersistenceRetry(version)
          }
        } else {
          state.pendingPatch = {
            profile: {
              ...(patch.profile ?? {}),
              ...(state.pendingPatch.profile ?? {})
            }
          }
          schedulePlayerCloudPersistenceRetry(version)
        }
      }

      throw error
    }
  }
}
