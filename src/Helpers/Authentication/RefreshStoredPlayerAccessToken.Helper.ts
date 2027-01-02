import { persistPlayerSession } from './PersistPlayerSession.Helper'
import { refreshPlayerSession } from './RefreshPlayerSession.Helper'

import {
  PLAYER_CLOUD_REFRESH_TOKEN_STORAGE_KEY,
  PLAYER_CLOUD_TOKEN_STORAGE_KEY
} from '@/Helpers/Systems/PlayerCloud/PlayerCloud.Constants'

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

  persistPlayerSession(session)

  return session.access_token
}
