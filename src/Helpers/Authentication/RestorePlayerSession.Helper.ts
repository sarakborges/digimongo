import type { PlayerSessionRestoreResult } from './PlayerSessionRestoreResult.Type'
import { restoreStoredPlayerSession } from './RestoreStoredPlayerSession.Helper'

let restorePromise: Promise<PlayerSessionRestoreResult> | null = null

export function restorePlayerSession(): Promise<PlayerSessionRestoreResult> {
  if (!restorePromise) {
    restorePromise = restoreStoredPlayerSession().finally(() => {
      restorePromise = null
    })
  }

  return restorePromise
}
