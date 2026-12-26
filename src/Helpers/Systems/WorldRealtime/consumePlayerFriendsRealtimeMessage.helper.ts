import { playerFriendsRealtimeState } from './PlayerFriendsRealtime.state'
import type { PlayerFriendsRealtimeMessage } from './PlayerFriendsRealtime.type'

export function consumePlayerFriendsRealtimeMessage(
  message: PlayerFriendsRealtimeMessage
): boolean {
  if (
    message.type !== 'friends.action.result' &&
    message.type !== 'friends.action.error'
  ) {
    return false
  }

  if (typeof message.actionId !== 'string') return true

  const pending = playerFriendsRealtimeState.pendingActions.get(
    message.actionId
  )
  if (!pending) return true

  playerFriendsRealtimeState.pendingActions.delete(message.actionId)
  window.clearTimeout(pending.timeout)

  if (message.type === 'friends.action.result') {
    pending.resolve(message.friends)
  } else {
    pending.reject(
      new Error(
        typeof message.message === 'string'
          ? message.message
          : 'Não foi possível atualizar os amigos.'
      )
    )
  }

  return true
}
