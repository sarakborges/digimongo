import { performPlayerFriendsRealtimeAction } from '../WorldRealtime/playerFriendsRealtime.helper'
import { getPlayerCloudState } from './getPlayerCloudState.helper'
import { normalizePlayerFriendsState } from './normalizePlayerFriendsState.helper'
import { playerCloudSessionState } from './playerCloudSessionState'
import { requirePlayerCloudState } from './requirePlayerCloudState.helper'
import { setPlayerCloudState } from './setPlayerCloudState.helper'

export async function refreshPlayerFriendsState(): Promise<void> {
  if (!getPlayerCloudState()) return

  const sessionVersion = playerCloudSessionState.sessionVersion
  const response = await performPlayerFriendsRealtimeAction('list')

  if (
    sessionVersion !== playerCloudSessionState.sessionVersion ||
    !getPlayerCloudState()
  ) {
    return
  }

  const friends = normalizePlayerFriendsState(response)

  if (!friends) {
    throw new Error('O servidor retornou dados de amigos inválidos.')
  }

  const currentState = requirePlayerCloudState()
  setPlayerCloudState({ ...currentState, friends })
}
