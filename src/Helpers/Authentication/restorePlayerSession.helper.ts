import {
  PLAYER_CLOUD_REFRESH_TOKEN_STORAGE_KEY,
  PLAYER_CLOUD_TOKEN_STORAGE_KEY,
  getPlayerCloudApiBaseUrl
} from '../Systems/PlayerCloud/playerCloudStore.helper'
import type { AuthSession } from './authenticate.helper'

type PlayerSessionRestoreResult = {
  isAuthenticated: boolean
  shouldClear: boolean
  session?: AuthSession
}

let restorePromise: Promise<PlayerSessionRestoreResult> | null = null

function isAuthSession(value: unknown): value is AuthSession {
  if (typeof value !== 'object' || value === null) return false

  const session = value as Record<string, unknown>

  return (
    typeof session.access_token === 'string' &&
    typeof session.refresh_token === 'string'
  )
}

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
    const response = await fetch(
      getPlayerCloudApiBaseUrl() + '/api/auth/refresh',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken })
      }
    )

    if (response.ok) {
      const session: unknown = await response.json()

      if (isAuthSession(session)) {
        return { isAuthenticated: true, shouldClear: false, session }
      }

      return { isAuthenticated: false, shouldClear: true }
    }

    if ([400, 401, 403].includes(response.status)) {
      return { isAuthenticated: false, shouldClear: true }
    }

    return {
      isAuthenticated: Boolean(accessToken),
      shouldClear: false
    }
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
