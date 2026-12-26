import type { WorldRealtimeSession } from './WorldRealtimeSession.type'
import { clearWorldRealtimePositionInterval } from './clearWorldRealtimePositionInterval.helper'
import { clearWorldRealtimeConnection } from './playerFriendsRealtime.helper'

export function cleanupWorldRealtimeSession(session: WorldRealtimeSession) {
  session.active = false
  session.authenticated = false
  clearWorldRealtimePositionInterval(session)

  if (session.reconnectTimeout !== null) {
    window.clearTimeout(session.reconnectTimeout)
  }

  if (session.socket) {
    clearWorldRealtimeConnection(session.socket)
    session.socket.close(1000, 'World session ended')
  }

  session.socket = null
}
