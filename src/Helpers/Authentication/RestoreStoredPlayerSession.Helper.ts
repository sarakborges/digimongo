import type { PlayerSessionRestoreResult } from './PlayerSessionRestoreResult.Type'
import { refreshPlayerSession } from './RefreshPlayerSession.Helper'

import {
  PLAYER_CLOUD_REFRESH_TOKEN_STORAGE_KEY,
  PLAYER_CLOUD_TOKEN_STORAGE_KEY
} from '@/Helpers/Systems/PlayerCloud/PlayerCloud.Constants'

export async function restoreStoredPlayerSession(): Promise<PlayerSessionRestoreResult> {
  const accessToken = window.localStorage.getItem(
    PLAYER_CLOUD_TOKEN_STORAGE_KEY
  )
  const refreshToken = window.localStorage.getItem(
    PLAYER_CLOUD_REFRESH_TOKEN_STORAGE_KEY
  )

  if (accessToken) {
    return { isAuthenticated: true, shouldClear: false }
  }

  if (!refreshToken) {
    return { isAuthenticated: false, shouldClear: true }
  }

  try {
    const session = await refreshPlayerSession(refreshToken)

    return session
      ? { isAuthenticated: true, shouldClear: false, session }
      : { isAuthenticated: false, shouldClear: true }
  } catch {
    return { isAuthenticated: false, shouldClear: false }
  }
}
