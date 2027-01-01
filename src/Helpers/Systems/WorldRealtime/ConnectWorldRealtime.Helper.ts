import { handleWorldRealtimeClose } from './HandleWorldRealtimeClose.Helper'
import { handleWorldRealtimeError } from './HandleWorldRealtimeError.Helper'
import { handleWorldRealtimeMessage } from './HandleWorldRealtimeMessage.Helper'
import { handleWorldRealtimeOpen } from './HandleWorldRealtimeOpen.Helper'
import { setWorldRealtimeConnection } from './PlayerFriendsRealtime.Helper'
import { scheduleWorldRealtimeReconnect } from './ScheduleWorldRealtimeReconnect.Helper'
import type { WorldRealtimeSession } from './WorldRealtimeSession.Type'

import { getPlayerCloudAccessToken } from '@/Helpers/Systems/PlayerCloud/PlayerCloudStore.Helper'

export function connectWorldRealtime(session: WorldRealtimeSession) {
  if (!session.active || session.socket?.readyState === WebSocket.CONNECTING) {
    return
  }

  if (!navigator.onLine) {
    scheduleWorldRealtimeReconnect(session, () => connectWorldRealtime(session))
    return
  }

  const accessToken = getPlayerCloudAccessToken()

  if (!accessToken) return

  const socketUrl = new URL('/api/realtime', session.baseUrl)
  socketUrl.protocol = socketUrl.protocol === 'https:' ? 'wss:' : 'ws:'

  session.hasAnnouncedBootstrapSnapshot = false
  const connection = new WebSocket(socketUrl)
  session.socket = connection
  setWorldRealtimeConnection(connection, false)

  connection.addEventListener('open', () =>
    handleWorldRealtimeOpen(session, connection, accessToken)
  )
  connection.addEventListener('message', (event) =>
    handleWorldRealtimeMessage(session, connection, event)
  )
  connection.addEventListener('close', () =>
    handleWorldRealtimeClose(session, connection, () =>
      connectWorldRealtime(session)
    )
  )
  connection.addEventListener('error', () =>
    handleWorldRealtimeError(connection)
  )
}
