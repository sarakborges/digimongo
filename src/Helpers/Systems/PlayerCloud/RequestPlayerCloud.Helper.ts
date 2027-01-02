import { dispatchPlayerCloudRequestEvent } from './DispatchPlayerCloudRequestEvent.Helper'
import { PlayerCloudRequestError } from './PlayerCloudRequestError.Error'

import { refreshStoredPlayerAccessToken } from '@/Helpers/Authentication/RefreshStoredPlayerAccessToken.Helper'

type PlayerCloudRequest = {
  baseUrl: string
  token: string
  path: string
  method?: 'GET' | 'PATCH' | 'POST'
  body?: unknown
  idempotencyKey?: string
}

export const PLAYER_CLOUD_REQUEST_STARTED_EVENT = 'digimongo:request-started'
export const PLAYER_CLOUD_REQUEST_FINISHED_EVENT = 'digimongo:request-finished'
export const PLAYER_CLOUD_REQUEST_FAILED_EVENT = 'digimongo:request-failed'

export async function requestPlayerCloud({
  baseUrl,
  token,
  path,
  method = 'GET',
  body,
  idempotencyKey
}: PlayerCloudRequest): Promise<unknown> {
  const requestId = window.crypto.randomUUID()
  dispatchPlayerCloudRequestEvent(PLAYER_CLOUD_REQUEST_STARTED_EVENT, requestId)

  try {
    const headers: Record<string, string> = {
      Authorization: 'Bearer ' + token,
      ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
      ...(idempotencyKey ? { 'Idempotency-Key': idempotencyKey } : {})
    }
    const requestOptions: RequestInit = {
      method,
      headers,
      ...(body === undefined ? {} : { body: JSON.stringify(body) })
    }

    let response = await fetch(baseUrl + path, requestOptions)

    if (response.status === 401) {
      const refreshedToken = await refreshStoredPlayerAccessToken(token).catch(
        () => null
      )

      if (refreshedToken && refreshedToken !== token) {
        headers.Authorization = 'Bearer ' + refreshedToken
        response = await fetch(baseUrl + path, requestOptions)
      }
    }

    if (!response.ok) {
      const responseBody = await response.text()
      let detail = responseBody

      try {
        const parsedBody = JSON.parse(responseBody)
        detail = Array.isArray(parsedBody.message)
          ? parsedBody.message.join('; ')
          : parsedBody.message || parsedBody.error || responseBody
      } catch {
        // Keep the original response text when the server did not return JSON.
      }

      throw new PlayerCloudRequestError(
        response.status,
        'Player cloud request failed (HTTP ' +
          response.status +
          ')' +
          (detail ? ': ' + detail : '.')
      )
    }

    const responseBody = await response.text()

    if (!responseBody.trim()) return null

    try {
      return JSON.parse(responseBody) as unknown
    } catch {
      return responseBody
    }
  } catch (error) {
    dispatchPlayerCloudRequestEvent(
      PLAYER_CLOUD_REQUEST_FAILED_EVENT,
      requestId,
      error instanceof Error ? error.message : undefined
    )
    throw error
  } finally {
    dispatchPlayerCloudRequestEvent(
      PLAYER_CLOUD_REQUEST_FINISHED_EVENT,
      requestId
    )
  }
}
