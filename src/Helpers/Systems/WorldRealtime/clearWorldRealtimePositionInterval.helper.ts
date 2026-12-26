import type { WorldRealtimeSession } from './WorldRealtimeSession.type'

export function clearWorldRealtimePositionInterval(
  session: WorldRealtimeSession
) {
  if (session.positionInterval === null) return

  window.clearInterval(session.positionInterval)
  session.positionInterval = null
}
