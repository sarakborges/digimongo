import type { WorldRealtimeSession } from './WorldRealtimeSession.type'

export function handleWorldRealtimeOffline(session: WorldRealtimeSession) {
  session.socket?.close(1001, 'Network unavailable')
}
