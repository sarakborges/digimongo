import { playerFriendsRealtimeState } from './PlayerFriendsRealtime.state'

export function getAuthenticatedPlayerFriendsRealtimeSocket() {
  const { socket, isAuthenticated } = playerFriendsRealtimeState

  return socket?.readyState === WebSocket.OPEN && isAuthenticated
    ? socket
    : null
}
