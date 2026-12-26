import { clearWorldRealtimeConnection } from './playerFriendsRealtime.helper'
import { clearWorldRealtimePositionInterval } from './clearWorldRealtimePositionInterval.helper'
import type { WorldRealtimeSession } from './WorldRealtimeSession.type'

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
