import type { PlayerFriendsState } from '@/Types/Index'

import { isRecord } from '@/Helpers/Validation/IsRecord.Helper'

export function normalizePlayerFriendsState(
  value: unknown
): PlayerFriendsState | null {
  if (
    !isRecord(value) ||
    typeof value.friendCode !== 'string' ||
    !Array.isArray(value.friends) ||
    !Array.isArray(value.sentRequests) ||
    !Array.isArray(value.receivedRequests)
  ) {
    return null
  }

  return value as unknown as PlayerFriendsState
}
