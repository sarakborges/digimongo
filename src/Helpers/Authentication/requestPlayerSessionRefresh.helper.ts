import { getPlayerCloudApiBaseUrl } from '../Systems/PlayerCloud/getPlayerCloudApiBaseUrl.helper'
import type { AuthSession } from './authenticate.helper'
import { normalizeAuthSession } from './normalizeAuthSession.helper'

export async function requestPlayerSessionRefresh(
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

  return normalizeAuthSession(session)
}
