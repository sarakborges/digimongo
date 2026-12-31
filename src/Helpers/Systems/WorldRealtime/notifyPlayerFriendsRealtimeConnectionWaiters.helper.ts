import { playerFriendsRealtimeState } from './playerFriendsRealtime.state'
import { getAuthenticatedPlayerFriendsRealtimeSocket } from './getAuthenticatedPlayerFriendsRealtimeSocket.helper'

export function notifyPlayerFriendsRealtimeConnectionWaiters() {
  const socket = getAuthenticatedPlayerFriendsRealtimeSocket()
  if (!socket) return

  playerFriendsRealtimeState.connectionWaiters.forEach((timeout, resolve) => {
    window.clearTimeout(timeout)
    resolve(socket)
  })
  playerFriendsRealtimeState.connectionWaiters.clear()
}
