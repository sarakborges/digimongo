import type { PlayerFriendActionNotifier } from './PlayerFriendsAction.type'

export function showPlayerFriendActionError(
  notifyGameEvent: PlayerFriendActionNotifier,
  error?: unknown
) {
  notifyGameEvent({
    type: 'request-failed',
    message: error instanceof Error ? error.message : undefined
  })
}
