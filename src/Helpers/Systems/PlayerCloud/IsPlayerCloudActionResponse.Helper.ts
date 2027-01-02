import { isRecord } from '@/Helpers/Validation/IsRecord.Helper'

export type PlayerCloudActionResponse = Record<string, unknown> & {
  state: Record<string, unknown>
}

export function isPlayerCloudActionResponse(
  value: unknown
): value is PlayerCloudActionResponse {
  return isRecord(value) && isRecord(value.state)
}
