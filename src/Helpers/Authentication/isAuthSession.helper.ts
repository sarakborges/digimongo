import type { AuthSession } from './authenticate.helper'

export function isAuthSession(value: unknown): value is AuthSession {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false
  }

  const session = value as Record<string, unknown>

  return (
    typeof session.access_token === 'string' &&
    typeof session.refresh_token === 'string'
  )
}
