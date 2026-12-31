import { PLAYER_CLOUD_TOKEN_STORAGE_KEY } from './PlayerCloud.constants'

export function getPlayerCloudAccessToken(): string | null {
  if (typeof window === 'undefined') return null

  return window.localStorage.getItem(PLAYER_CLOUD_TOKEN_STORAGE_KEY)
}
