import { playerFriendsRealtimeState } from './PlayerFriendsRealtime.state'
import type { PlayerFriendsRealtimeAction } from './PlayerFriendsRealtime.type'
import { createPlayerFriendsRealtimeActionId } from './createPlayerFriendsRealtimeActionId.helper'
import { getAuthenticatedPlayerFriendsRealtimeSocket } from './getAuthenticatedPlayerFriendsRealtimeSocket.helper'
import { waitForAuthenticatedPlayerFriendsRealtimeSocket } from './waitForAuthenticatedPlayerFriendsRealtimeSocket.helper'

export async function performPlayerFriendsRealtimeAction(
  action: PlayerFriendsRealtimeAction,
  payload: Record<string, string> = {}
): Promise<unknown> {
  const connection = await waitForAuthenticatedPlayerFriendsRealtimeSocket()
  if (connection !== getAuthenticatedPlayerFriendsRealtimeSocket()) {
    throw new Error('A conexão em tempo real foi alterada. Tente novamente.')
  }

  const actionId = createPlayerFriendsRealtimeActionId()

  return new Promise((resolve, reject) => {
    const timeout = window.setTimeout(() => {
      playerFriendsRealtimeState.pendingActions.delete(actionId)
      reject(new Error('O servidor não respondeu à ação de amigos.'))
    }, 15000)

    playerFriendsRealtimeState.pendingActions.set(actionId, {
      resolve,
      reject,
      timeout
    })

    try {
      connection.send(
        JSON.stringify({
          type: 'friends.action',
          actionId,
          action,
          ...payload
        })
      )
    } catch {
      window.clearTimeout(timeout)
      playerFriendsRealtimeState.pendingActions.delete(actionId)
      reject(new Error('Não foi possível enviar a ação de amigos.'))
    }
  })
}
