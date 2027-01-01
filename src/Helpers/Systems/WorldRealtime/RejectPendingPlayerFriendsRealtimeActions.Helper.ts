import { playerFriendsRealtimeState } from './PlayerFriendsRealtime.State'

export function rejectPendingPlayerFriendsRealtimeActions(message: string) {
  playerFriendsRealtimeState.pendingActions.forEach((pending) => {
    window.clearTimeout(pending.timeout)
    pending.reject(new Error(message))
  })
  playerFriendsRealtimeState.pendingActions.clear()
}
