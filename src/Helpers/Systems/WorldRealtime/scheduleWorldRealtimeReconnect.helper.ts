import type { WorldRealtimeSession } from './WorldRealtimeSession.Type'

export function scheduleWorldRealtimeReconnect(
  session: WorldRealtimeSession,
  reconnect: () => void
) {
  if (!session.active || session.reconnectTimeout !== null) return

  session.reconnectTimeout = window.setTimeout(() => {
    session.reconnectTimeout = null
    reconnect()
  }, session.reconnectDelay)
  session.reconnectDelay = Math.min(session.reconnectDelay * 2, 30000)
}
