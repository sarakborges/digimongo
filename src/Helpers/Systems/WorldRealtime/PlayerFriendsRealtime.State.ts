import type { PendingPlayerFriendsRealtimeAction } from './PlayerFriendsRealtime.Type'

export const playerFriendsRealtimeState = {
  socket: null as WebSocket | null,
  isAuthenticated: false,
  pendingActions: new Map<string, PendingPlayerFriendsRealtimeAction>(),
  connectionWaiters: new Map<(socket: WebSocket) => void, number>()
}
