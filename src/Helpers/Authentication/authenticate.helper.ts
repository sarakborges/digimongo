import { getPlayerCloudApiBaseUrl } from '../Systems/PlayerCloud/playerCloudStore.helper'

export type AuthSession = {
  access_token: string
  refresh_token: string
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
    throw new Error(
      typeof data.message === 'string' ? data.message : ''
    )
  }

  if (
    typeof data.access_token !== 'string' ||
    typeof data.refresh_token !== 'string'
  ) {
    return null
  }

  return {
    access_token: data.access_token,
    refresh_token: data.refresh_token
  }
}
