export function getAccessTokenExpiresAt(
  accessToken: string
): number | null {
  const encodedPayload = accessToken.split('.')[1]

  if (!encodedPayload || typeof window === 'undefined') return null

  try {
    const base64Payload = encodedPayload
      .replace(/-/g, '+')
      .replace(/_/g, '/')
    const paddedPayload = base64Payload.padEnd(
      Math.ceil(base64Payload.length / 4) * 4,
      '='
    )
    const payload: unknown = JSON.parse(window.atob(paddedPayload))

    if (typeof payload !== 'object' || payload === null) return null

    const expiration = (payload as Record<string, unknown>).exp

    return typeof expiration === 'number' && Number.isFinite(expiration)
      ? expiration
      : null
  } catch {
    return null
  }
}
