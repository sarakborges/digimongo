import type { WorldRealtimeSession } from './WorldRealtimeSession.type'

export function handleWorldRealtimeOpen(
  session: WorldRealtimeSession,
  connection: WebSocket,
  accessToken: string
) {
  if (!session.active || session.socket !== connection) return

  connection.send(JSON.stringify({ type: 'authenticate', accessToken }))
}
