import type { PlayerSessionRestoreResult } from './PlayerSessionRestoreResult.type'
import { restoreStoredPlayerSession } from './restoreStoredPlayerSession.helper'

let restorePromise: Promise<PlayerSessionRestoreResult> | null = null

export function restorePlayerSession(): Promise<PlayerSessionRestoreResult> {
  if (!restorePromise) {
    restorePromise = restoreStoredPlayerSession().finally(() => {
      restorePromise = null
    })
  }

  return restorePromise
}
