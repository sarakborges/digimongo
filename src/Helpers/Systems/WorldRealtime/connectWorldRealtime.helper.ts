import { getPlayerCloudAccessToken } from '../PlayerCloud/playerCloudStore.helper'
import type { WorldRealtimeSession } from './WorldRealtimeSession.type'
import { handleWorldRealtimeClose } from './handleWorldRealtimeClose.helper'
import { handleWorldRealtimeError } from './handleWorldRealtimeError.helper'
import { handleWorldRealtimeMessage } from './handleWorldRealtimeMessage.helper'
import { handleWorldRealtimeOpen } from './handleWorldRealtimeOpen.helper'
import { setWorldRealtimeConnection } from './playerFriendsRealtime.helper'
import { scheduleWorldRealtimeReconnect } from './scheduleWorldRealtimeReconnect.helper'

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
