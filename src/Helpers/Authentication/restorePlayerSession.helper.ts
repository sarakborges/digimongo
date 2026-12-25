import type { AuthSession } from './authenticate.helper'
import { refreshPlayerSession } from './refreshPlayerSession.helper'

import {
  PLAYER_CLOUD_REFRESH_TOKEN_STORAGE_KEY,
  PLAYER_CLOUD_TOKEN_STORAGE_KEY,
  getPlayerCloudApiBaseUrl
} from '../Systems/PlayerCloud/playerCloudStore.helper'

type PlayerSessionRestoreResult = {
  isAuthenticated: boolean
  shouldClear: boolean
  session?: AuthSession
}

let restorePromise: Promise<PlayerSessionRestoreResult> | null = null

async function restoreStoredPlayerSession(): Promise<PlayerSessionRestoreResult> {
  const accessToken = window.localStorage.getItem(
    PLAYER_CLOUD_TOKEN_STORAGE_KEY
  )
  const refreshToken = window.localStorage.getItem(
    PLAYER_CLOUD_REFRESH_TOKEN_STORAGE_KEY
  )

  if (!accessToken && !refreshToken) {
    return { isAuthenticated: false, shouldClear: true }
  }

  if (accessToken) {
    try {
      const response = await fetch(
        getPlayerCloudApiBaseUrl() + '/api/players/state',
        { headers: { Authorization: 'Bearer ' + accessToken } }
      )

      if (response.ok) {
        return { isAuthenticated: true, shouldClear: false }
      }

      if (response.status !== 401 && response.status !== 403) {
        return { isAuthenticated: true, shouldClear: false }
      }
    } catch {
      return { isAuthenticated: true, shouldClear: false }
    }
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
    return {
      isAuthenticated: Boolean(accessToken),
      shouldClear: false
    }
  }
}

export function restorePlayerSession(): Promise<PlayerSessionRestoreResult> {
  if (!restorePromise) {
    restorePromise = restoreStoredPlayerSession().finally(() => {
      restorePromise = null
    })
  }

  return restorePromise
}
