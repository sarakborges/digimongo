import { notifyPlayerFriendsRealtimeConnectionWaiters } from './NotifyPlayerFriendsRealtimeConnectionWaiters.Helper'
import { playerFriendsRealtimeState } from './PlayerFriendsRealtime.State'
import { rejectPendingPlayerFriendsRealtimeActions } from './RejectPendingPlayerFriendsRealtimeActions.Helper'

export function clearWorldRealtimeConnection(connection: WebSocket) {
  if (playerFriendsRealtimeState.socket !== connection) return

  playerFriendsRealtimeState.socket = null
  playerFriendsRealtimeState.isAuthenticated = false
  rejectPendingPlayerFriendsRealtimeActions(
    'A conexão em tempo real foi interrompida.'
  )
  notifyPlayerFriendsRealtimeConnectionWaiters()
}
