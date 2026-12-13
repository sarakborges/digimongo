export type PlayerCloudActionResponse = Record<string, unknown> & {
  state: Record<string, unknown>
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function isPlayerCloudActionResponse(
  value: unknown
): value is PlayerCloudActionResponse {
  return isRecord(value) && isRecord(value.state)
}
