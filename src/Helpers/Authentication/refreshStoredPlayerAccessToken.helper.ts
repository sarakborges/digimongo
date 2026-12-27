import {
  PLAYER_CLOUD_REFRESH_TOKEN_STORAGE_KEY,
  PLAYER_CLOUD_TOKEN_STORAGE_KEY
} from '../Systems/PlayerCloud/PlayerCloud.constants'
import { refreshPlayerSession } from './refreshPlayerSession.helper'

export async function refreshStoredPlayerAccessToken(
  rejectedAccessToken: string
): Promise<string | null> {
  if (typeof window === 'undefined') return null

  const currentAccessToken = window.localStorage.getItem(
    PLAYER_CLOUD_TOKEN_STORAGE_KEY
  )

  if (currentAccessToken && currentAccessToken !== rejectedAccessToken) {
    return currentAccessToken
  }

  const refreshToken = window.localStorage.getItem(
    PLAYER_CLOUD_REFRESH_TOKEN_STORAGE_KEY
  )

  if (!refreshToken) return null

  const session = await refreshPlayerSession(refreshToken)

  if (!session) return null

  const latestAccessToken = window.localStorage.getItem(
    PLAYER_CLOUD_TOKEN_STORAGE_KEY
  )

  if (!latestAccessToken) return null
  if (latestAccessToken !== rejectedAccessToken) return latestAccessToken

  window.localStorage.setItem(
    PLAYER_CLOUD_TOKEN_STORAGE_KEY,
    session.access_token
  )
  window.localStorage.setItem(
    PLAYER_CLOUD_REFRESH_TOKEN_STORAGE_KEY,
    session.refresh_token
  )

  return session.access_token
}
