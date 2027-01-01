import { getAccessTokenExpiresAt } from './GetAccessTokenExpiresAt.Helper'
import { persistPlayerSession } from './PersistPlayerSession.Helper'
import { refreshPlayerSession } from './RefreshPlayerSession.Helper'

import {
  PLAYER_CLOUD_REFRESH_TOKEN_STORAGE_KEY,
  PLAYER_CLOUD_SESSION_EXPIRES_AT_STORAGE_KEY,
  PLAYER_CLOUD_TOKEN_STORAGE_KEY
} from '@/Helpers/Systems/PlayerCloud/PlayerCloud.Constants'

const PLAYER_SESSION_REFRESH_BUFFER_MS = 60_000

export async function refreshStoredPlayerSessionIfExpiring(): Promise<boolean> {
  if (typeof window === 'undefined') return true

  const accessToken = window.localStorage.getItem(
    PLAYER_CLOUD_TOKEN_STORAGE_KEY
  )

  if (!accessToken) return false

  const storedExpiration = Number(
    window.localStorage.getItem(PLAYER_CLOUD_SESSION_EXPIRES_AT_STORAGE_KEY)
  )
  const expiresAt =
    getAccessTokenExpiresAt(accessToken) ||
    (Number.isFinite(storedExpiration) && storedExpiration > 0
      ? storedExpiration
      : null)

  if (!expiresAt) return true

  const remainingLifetime = expiresAt * 1000 - Date.now()

  if (remainingLifetime > PLAYER_SESSION_REFRESH_BUFFER_MS) return true

  const refreshToken = window.localStorage.getItem(
    PLAYER_CLOUD_REFRESH_TOKEN_STORAGE_KEY
  )

  if (!refreshToken) return false

  const session = await refreshPlayerSession(refreshToken)
  const latestAccessToken = window.localStorage.getItem(
    PLAYER_CLOUD_TOKEN_STORAGE_KEY
  )

  if (latestAccessToken !== accessToken) return Boolean(latestAccessToken)
  if (!session) return false

  persistPlayerSession(session)

  return true
}
