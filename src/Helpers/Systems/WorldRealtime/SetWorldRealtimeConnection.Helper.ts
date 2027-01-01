import { notifyPlayerFriendsRealtimeConnectionWaiters } from './NotifyPlayerFriendsRealtimeConnectionWaiters.Helper'
import { playerFriendsRealtimeState } from './PlayerFriendsRealtime.State'

export function setWorldRealtimeConnection(
  connection: WebSocket,
  authenticated: boolean
) {
  playerFriendsRealtimeState.socket = connection
  playerFriendsRealtimeState.isAuthenticated = authenticated
  notifyPlayerFriendsRealtimeConnectionWaiters()
}
