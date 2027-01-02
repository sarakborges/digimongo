import { persistPlayerCloudPatch } from './PersistPlayerCloudPatch.Helper'
import { playerCloudPersistenceState } from './PlayerCloudPersistence.State'
import { PlayerCloudRequestError } from './PlayerCloudRequestError.Error'
import { schedulePlayerCloudPersistenceRetry } from './SchedulePlayerCloudPersistenceRetry.Helper'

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
