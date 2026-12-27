import type { AuthSession } from './authenticate.helper'
import { getAccessTokenExpiresAt } from './getAccessTokenExpiresAt.helper'
import { isAuthSession } from './isAuthSession.helper'

export function normalizeAuthSession(value: unknown): AuthSession | null {
  if (!isAuthSession(value)) return null

  const tokenExpiration = getAccessTokenExpiresAt(value.access_token)
  const expiresAt =
    value.expires_at ??
    tokenExpiration ??
    (value.expires_in
      ? Math.floor(Date.now() / 1000) + value.expires_in
      : undefined)

  return {
    access_token: value.access_token,
    refresh_token: value.refresh_token,
    ...(value.expires_in === undefined
      ? {}
      : { expires_in: value.expires_in }),
    ...(expiresAt === undefined ? {} : { expires_at: expiresAt })
  }
}
