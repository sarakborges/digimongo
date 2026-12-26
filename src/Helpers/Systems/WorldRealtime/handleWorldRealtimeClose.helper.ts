import type { WorldRealtimeSession } from './WorldRealtimeSession.type'
import { clearWorldRealtimePositionInterval } from './clearWorldRealtimePositionInterval.helper'
import { clearWorldRealtimeConnection } from './playerFriendsRealtime.helper'
import { scheduleWorldRealtimeReconnect } from './scheduleWorldRealtimeReconnect.helper'

export function handleWorldRealtimeClose(
  session: WorldRealtimeSession,
  connection: WebSocket,
  reconnect: () => void
) {
  clearWorldRealtimeConnection(connection)
  if (session.socket === connection) session.socket = null
  session.authenticated = false
  clearWorldRealtimePositionInterval(session)
  scheduleWorldRealtimeReconnect(session, reconnect)
}
