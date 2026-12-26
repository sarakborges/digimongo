import { getAuthenticatedPlayerFriendsRealtimeSocket } from './getAuthenticatedPlayerFriendsRealtimeSocket.helper'
import { playerFriendsRealtimeState } from './PlayerFriendsRealtime.state'

export function notifyPlayerFriendsRealtimeConnectionWaiters() {
  const socket = getAuthenticatedPlayerFriendsRealtimeSocket()
  if (!socket) return

  playerFriendsRealtimeState.connectionWaiters.forEach((timeout, resolve) => {
    window.clearTimeout(timeout)
    resolve(socket)
  })
  playerFriendsRealtimeState.connectionWaiters.clear()
}
