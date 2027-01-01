import { getPlayerCloudState } from './GetPlayerCloudState.Helper'
import { normalizePlayerFriendsState } from './NormalizePlayerFriendsState.Helper'
import { setPlayerCloudState } from './SetPlayerCloudState.Helper'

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
