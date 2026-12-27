import type { AuthSession } from './authenticate.helper'

export function isAuthSession(value: unknown): value is AuthSession {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false
  }

  const session = value as Record<string, unknown>

  return (
    typeof session.access_token === 'string' &&
    typeof session.refresh_token === 'string' &&
    (session.expires_in === undefined ||
      (typeof session.expires_in === 'number' &&
        Number.isFinite(session.expires_in) &&
        session.expires_in > 0)) &&
    (session.expires_at === undefined ||
      (typeof session.expires_at === 'number' &&
        Number.isFinite(session.expires_at) &&
        session.expires_at > 0))
  )
}
