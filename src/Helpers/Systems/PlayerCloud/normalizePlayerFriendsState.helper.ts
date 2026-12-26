import type { PlayerFriendsState } from '../../../Types'
import { isRecord } from '../../Validation/isRecord.helper'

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
