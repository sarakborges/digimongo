import { playerFriendsRealtimeState } from './PlayerFriendsRealtime.state'
import { getAuthenticatedPlayerFriendsRealtimeSocket } from './getAuthenticatedPlayerFriendsRealtimeSocket.helper'

export function waitForAuthenticatedPlayerFriendsRealtimeSocket(): Promise<WebSocket> {
  const currentSocket = getAuthenticatedPlayerFriendsRealtimeSocket()
  if (currentSocket) return Promise.resolve(currentSocket)

  return new Promise((resolve, reject) => {
    const timeout = window.setTimeout(() => {
      playerFriendsRealtimeState.connectionWaiters.delete(resolve)
      reject(new Error('A conexão em tempo real não está disponível.'))
    }, 10000)

    playerFriendsRealtimeState.connectionWaiters.set(resolve, timeout)

    const readySocket = getAuthenticatedPlayerFriendsRealtimeSocket()
    if (!readySocket) return

    window.clearTimeout(timeout)
    playerFriendsRealtimeState.connectionWaiters.delete(resolve)
    resolve(readySocket)
  })
}
