import { playerFriendsRealtimeState } from './PlayerFriendsRealtime.state'
import { notifyPlayerFriendsRealtimeConnectionWaiters } from './notifyPlayerFriendsRealtimeConnectionWaiters.helper'
import { rejectPendingPlayerFriendsRealtimeActions } from './rejectPendingPlayerFriendsRealtimeActions.helper'

export function clearWorldRealtimeConnection(connection: WebSocket) {
  if (playerFriendsRealtimeState.socket !== connection) return

  playerFriendsRealtimeState.socket = null
  playerFriendsRealtimeState.isAuthenticated = false
  rejectPendingPlayerFriendsRealtimeActions(
    'A conexão em tempo real foi interrompida.'
  )
  notifyPlayerFriendsRealtimeConnectionWaiters()
}
