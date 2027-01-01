import { connectWorldRealtime } from './ConnectWorldRealtime.Helper'
import type { WorldRealtimeSession } from './WorldRealtimeSession.Type'

export function handleWorldRealtimeOnline(session: WorldRealtimeSession) {
  if (session.reconnectTimeout !== null) {
    window.clearTimeout(session.reconnectTimeout)
    session.reconnectTimeout = null
  }

  connectWorldRealtime(session)
}
