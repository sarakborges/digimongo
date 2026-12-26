import { playerFriendsRealtimeState } from './PlayerFriendsRealtime.state'
import { notifyPlayerFriendsRealtimeConnectionWaiters } from './notifyPlayerFriendsRealtimeConnectionWaiters.helper'

export function setWorldRealtimeConnection(
  connection: WebSocket,
  authenticated: boolean
) {
  playerFriendsRealtimeState.socket = connection
  playerFriendsRealtimeState.isAuthenticated = authenticated
  notifyPlayerFriendsRealtimeConnectionWaiters()
}
