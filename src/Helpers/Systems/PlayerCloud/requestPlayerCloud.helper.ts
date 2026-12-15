export class PlayerCloudRequestError extends Error {
  constructor(readonly status: number, message: string) {
    super(message)
    this.name = 'PlayerCloudRequestError'
  }
}

export function isPlayerCloudConflictError(error: unknown): boolean {
  return error instanceof PlayerCloudRequestError && error.status === 409
}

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

function dispatchRequestEvent(name: string, requestId: string) {
  if (typeof window === 'undefined') return

  window.dispatchEvent(new CustomEvent(name, { detail: { requestId } }))
}

export async function requestPlayerCloud({
  baseUrl,
  token,
  path,
  method = 'GET',
  body,
  idempotencyKey
}: PlayerCloudRequest): Promise<unknown> {
  const requestId = window.crypto.randomUUID()
  dispatchRequestEvent(PLAYER_CLOUD_REQUEST_STARTED_EVENT, requestId)

  try {
    const response = await fetch(baseUrl + path, {
      method,
      headers: {
        Authorization: 'Bearer ' + token,
        ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
        ...(idempotencyKey ? { 'Idempotency-Key': idempotencyKey } : {})
      },
      ...(body === undefined ? {} : { body: JSON.stringify(body) })
    })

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
    dispatchRequestEvent(PLAYER_CLOUD_REQUEST_FAILED_EVENT, requestId)
    throw error
  } finally {
    dispatchRequestEvent(PLAYER_CLOUD_REQUEST_FINISHED_EVENT, requestId)
  }
}
