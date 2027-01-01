import type { WorldRealtimeSession } from './WorldRealtimeSession.Type'

export function handleWorldRealtimeOffline(session: WorldRealtimeSession) {
  session.socket?.close(1001, 'Network unavailable')
}
