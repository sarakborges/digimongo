import {
  PLAYER_CLOUD_REFRESH_TOKEN_STORAGE_KEY,
  PLAYER_CLOUD_SESSION_EXPIRES_AT_STORAGE_KEY,
  PLAYER_CLOUD_TOKEN_STORAGE_KEY
} from '../Systems/PlayerCloud/PlayerCloud.constants'
import type { AuthSession } from './authenticate.helper'
import { getAccessTokenExpiresAt } from './getAccessTokenExpiresAt.helper'

export function persistPlayerSession(session: AuthSession): void {
  if (typeof window === 'undefined') return

  window.localStorage.setItem(
    PLAYER_CLOUD_REFRESH_TOKEN_STORAGE_KEY,
    session.refresh_token
  )
  window.localStorage.setItem(
    PLAYER_CLOUD_TOKEN_STORAGE_KEY,
    session.access_token
  )

  const expiresAt =
    session.expires_at ?? getAccessTokenExpiresAt(session.access_token)

  if (expiresAt) {
    window.localStorage.setItem(
      PLAYER_CLOUD_SESSION_EXPIRES_AT_STORAGE_KEY,
      String(expiresAt)
    )
  } else {
    window.localStorage.removeItem(
      PLAYER_CLOUD_SESSION_EXPIRES_AT_STORAGE_KEY
    )
  }
}
