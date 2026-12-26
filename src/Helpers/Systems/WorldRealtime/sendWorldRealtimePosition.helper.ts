import { POSITION_SYNC_INTERVAL_MS } from './worldRealtime.constants'
import type { WorldRealtimeSession } from './WorldRealtimeSession.type'

export function sendWorldRealtimePosition(session: WorldRealtimeSession) {
  const currentSocket = session.socket
  const currentPosition = session.positionRef.current

  if (
    !session.authenticated ||
    !currentSocket ||
    currentSocket.readyState !== WebSocket.OPEN ||
    !currentPosition
  ) {
    return
  }

  currentSocket.send(
    JSON.stringify({
      type: 'position',
      ...currentPosition,
      ...(!session.hasAnnouncedBootstrapSnapshot
        ? { bootstrapSnapshotLoaded: true }
        : {})
    })
  )
  session.hasAnnouncedBootstrapSnapshot = true
}
