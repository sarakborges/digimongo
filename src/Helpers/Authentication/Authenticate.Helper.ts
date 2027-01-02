import { normalizeAuthSession } from './NormalizeAuthSession.Helper'

import { getPlayerCloudApiBaseUrl } from '@/Helpers/Systems/PlayerCloud/PlayerCloudStore.Helper'

export type AuthSession = {
  access_token: string
  refresh_token: string
  expires_in?: number
  expires_at?: number
}

export type AuthenticationMode = 'login' | 'register'

export async function authenticatePlayer(
  mode: AuthenticationMode,
  email: string,
  password: string
): Promise<AuthSession | null> {
  const response = await fetch(
    getPlayerCloudApiBaseUrl() + '/api/auth/' + mode,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    }
  )

  const responseData: unknown = await response.json().catch(() => null)
  const data =
    typeof responseData === 'object' && responseData !== null
      ? (responseData as Record<string, unknown>)
      : {}

  if (!response.ok) {
    throw new Error(typeof data.message === 'string' ? data.message : '')
  }

  return normalizeAuthSession(responseData)
}
