import { getAuthenticatedPlayerFriendsRealtimeSocket } from './GetAuthenticatedPlayerFriendsRealtimeSocket.Helper'
import { playerFriendsRealtimeState } from './PlayerFriendsRealtime.State'

export function notifyPlayerFriendsRealtimeConnectionWaiters() {
  const socket = getAuthenticatedPlayerFriendsRealtimeSocket()
  if (!socket) return

  playerFriendsRealtimeState.connectionWaiters.forEach((timeout, resolve) => {
    window.clearTimeout(timeout)
    resolve(socket)
  })
  playerFriendsRealtimeState.connectionWaiters.clear()
}
