import { clearWorldRealtimePositionInterval } from './ClearWorldRealtimePositionInterval.Helper'
import { clearWorldRealtimeConnection } from './PlayerFriendsRealtime.Helper'
import { scheduleWorldRealtimeReconnect } from './ScheduleWorldRealtimeReconnect.Helper'
import type { WorldRealtimeSession } from './WorldRealtimeSession.Type'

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
