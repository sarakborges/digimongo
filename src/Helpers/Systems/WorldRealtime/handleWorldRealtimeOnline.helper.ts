import { connectWorldRealtime } from './connectWorldRealtime.helper'
import type { WorldRealtimeSession } from './WorldRealtimeSession.type'

export function handleWorldRealtimeOnline(session: WorldRealtimeSession) {
  if (session.reconnectTimeout !== null) {
    window.clearTimeout(session.reconnectTimeout)
    session.reconnectTimeout = null
  }

  connectWorldRealtime(session)
}
