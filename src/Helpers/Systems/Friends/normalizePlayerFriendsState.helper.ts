import type { PlayerFriendsState } from '../../../Types'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isFriend(value: unknown): boolean {
  return (
    isRecord(value) &&
    typeof value.name === 'string' &&
    typeof value.friendCode === 'string'
  )
}

function isFriendRequest(value: unknown): boolean {
  return (
    isRecord(value) &&
    typeof value.id === 'string' &&
    typeof value.name === 'string' &&
    typeof value.friendCode === 'string' &&
    typeof value.createdAt === 'string'
  )
}

export function normalizePlayerFriendsState(
  value: unknown
): PlayerFriendsState | null {
  if (
    !isRecord(value) ||
    typeof value.friendCode !== 'string' ||
    !Array.isArray(value.friends) ||
    !value.friends.every(isFriend) ||
    !Array.isArray(value.sentRequests) ||
    !value.sentRequests.every(isFriendRequest) ||
    !Array.isArray(value.receivedRequests) ||
    !value.receivedRequests.every(isFriendRequest)
  ) {
    return null
  }

  return value as unknown as PlayerFriendsState
}
