import type { AuthSession } from './authenticate.helper'

import { getPlayerCloudApiBaseUrl } from '../Systems/PlayerCloud/playerCloudStore.helper'

function isAuthSession(value: unknown): value is AuthSession {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false
  }

  const session = value as Record<string, unknown>

  return (
    typeof session.access_token === 'string' &&
    typeof session.refresh_token === 'string'
  )
}

export async function refreshPlayerSession(
  refreshToken: string
): Promise<AuthSession | null> {
  const response = await fetch(
    getPlayerCloudApiBaseUrl() + '/api/auth/refresh',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken })
    }
  )

  if ([400, 401, 403].includes(response.status)) return null
  if (!response.ok) throw new Error('Não foi possível renovar a sessão.')

  const session: unknown = await response.json().catch(() => null)

  return isAuthSession(session) ? session : null
}
