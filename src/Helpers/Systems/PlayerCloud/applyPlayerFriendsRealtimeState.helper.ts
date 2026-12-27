import { getPlayerCloudState } from './getPlayerCloudState.helper'
import { normalizePlayerFriendsState } from './normalizePlayerFriendsState.helper'
import { setPlayerCloudState } from './setPlayerCloudState.helper'

export function applyPlayerFriendsRealtimeState(value: unknown): void {
  const currentState = getPlayerCloudState()
  const friends = normalizePlayerFriendsState(value)

  if (!currentState || !friends) return

  setPlayerCloudState({ ...currentState, friends })
}
