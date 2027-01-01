import { getPlayerCloudState } from './GetPlayerCloudState.Helper'
import { normalizePlayerFriendsState } from './normalizePlayerFriendsState.helper'
import { setPlayerCloudState } from './setPlayerCloudState.helper'

export function applyPlayerFriendsRealtimeState(value: unknown): void {
  const currentState = getPlayerCloudState()
  const friends = normalizePlayerFriendsState(value)

  if (!currentState || !friends) {
    console.warn('The realtime friends state update is invalid.')
    return
  }

  setPlayerCloudState({
    ...currentState,
    friends
  })
}
