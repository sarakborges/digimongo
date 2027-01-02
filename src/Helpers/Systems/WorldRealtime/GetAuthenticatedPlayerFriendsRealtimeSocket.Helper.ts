import { playerFriendsRealtimeState } from './PlayerFriendsRealtime.State'

export function getAuthenticatedPlayerFriendsRealtimeSocket() {
  const { socket, isAuthenticated } = playerFriendsRealtimeState

  return socket?.readyState === WebSocket.OPEN && isAuthenticated
    ? socket
    : null
}
