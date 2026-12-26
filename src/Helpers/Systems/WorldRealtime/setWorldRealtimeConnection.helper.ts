import { notifyPlayerFriendsRealtimeConnectionWaiters } from './notifyPlayerFriendsRealtimeConnectionWaiters.helper'
import { playerFriendsRealtimeState } from './PlayerFriendsRealtime.state'

export function setWorldRealtimeConnection(
  connection: WebSocket,
  authenticated: boolean
) {
  playerFriendsRealtimeState.socket = connection
  playerFriendsRealtimeState.isAuthenticated = authenticated
  notifyPlayerFriendsRealtimeConnectionWaiters()
}
