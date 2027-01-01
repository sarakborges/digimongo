import { normalizePlayerFriendsState } from './NormalizePlayerFriendsState.Helper'
import { requirePlayerCloudState } from './RequirePlayerCloudState.Helper'
import { setPlayerCloudState } from './SetPlayerCloudState.Helper'

import type { PlayerFriendsState } from '@/Types/Index'

import type { PlayerFriendsRealtimeAction } from '@/Helpers/Systems/WorldRealtime/PlayerFriendsRealtime.Helper'
import { performPlayerFriendsRealtimeAction } from '@/Helpers/Systems/WorldRealtime/PlayerFriendsRealtime.Helper'

export async function performPlayerFriendsAction(
  action: PlayerFriendsRealtimeAction,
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
