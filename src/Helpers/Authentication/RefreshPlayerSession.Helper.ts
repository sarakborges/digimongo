import type { AuthSession } from './Authenticate.Helper'
import { requestPlayerSessionRefresh } from './RequestPlayerSessionRefresh.Helper'

let refreshPromise: {
  refreshToken: string
  promise: Promise<AuthSession | null>
} | null = null

export function refreshPlayerSession(
  refreshToken: string
): Promise<AuthSession | null> {
  if (refreshPromise?.refreshToken === refreshToken) {
    return refreshPromise.promise
  }

  const promise = requestPlayerSessionRefresh(refreshToken).finally(() => {
    if (refreshPromise?.promise === promise) {
      refreshPromise = null
    }
  })

  refreshPromise = { refreshToken, promise }

  return promise
}
