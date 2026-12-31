import type { PlayerFriendActionNotifier } from './PlayerFriendsAction.Type'

export function showPlayerFriendActionError(
  notifyGameEvent: PlayerFriendActionNotifier,
  error?: unknown
) {
  notifyGameEvent({
    type: 'request-failed',
    message: error instanceof Error ? error.message : undefined
  })
}
