type PlayerCloudRequest = {
  baseUrl: string
  token: string
  path: string
  method?: 'GET' | 'PATCH' | 'POST'
  body?: unknown
  idempotencyKey?: string
}

export async function requestPlayerCloud({
  baseUrl,
  token,
  path,
  method = 'GET',
  body,
  idempotencyKey
}: PlayerCloudRequest): Promise<unknown> {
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

    throw new Error(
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
}
