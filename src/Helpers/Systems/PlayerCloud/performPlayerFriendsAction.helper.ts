import type { PlayerFriendsState } from '../../../Types'
import type { PlayerFriendsRealtimeAction } from '../WorldRealtime/playerFriendsRealtime.helper'
import { performPlayerFriendsRealtimeAction } from '../WorldRealtime/playerFriendsRealtime.helper'
import { normalizePlayerFriendsState } from './normalizePlayerFriendsState.helper'
import { requirePlayerCloudState } from './requirePlayerCloudState.helper'
import { setPlayerCloudState } from './setPlayerCloudState.helper'

export async function performPlayerFriendsAction(
  action: Exclude<PlayerFriendsRealtimeAction, 'list'>,
  body: Record<string, string> = {}
): Promise<PlayerFriendsState> {
  const result = await performPlayerFriendsRealtimeAction(action, body)
  const friends = normalizePlayerFriendsState(result)

  if (!friends) {
    throw new Error('O servidor retornou dados de amigos inválidos.')
  }

  const currentState = requirePlayerCloudState()
  setPlayerCloudState({ ...currentState, friends })

  return friends
}
