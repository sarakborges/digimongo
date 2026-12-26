import { notifyPlayerFriendsRealtimeConnectionWaiters } from './notifyPlayerFriendsRealtimeConnectionWaiters.helper'
import { rejectPendingPlayerFriendsRealtimeActions } from './rejectPendingPlayerFriendsRealtimeActions.helper'
import { playerFriendsRealtimeState } from './PlayerFriendsRealtime.state'

export function clearWorldRealtimeConnection(connection: WebSocket) {
  if (playerFriendsRealtimeState.socket !== connection) return

  playerFriendsRealtimeState.socket = null
  playerFriendsRealtimeState.isAuthenticated = false
  rejectPendingPlayerFriendsRealtimeActions(
    'A conexão em tempo real foi interrompida.'
  )
  notifyPlayerFriendsRealtimeConnectionWaiters()
}
