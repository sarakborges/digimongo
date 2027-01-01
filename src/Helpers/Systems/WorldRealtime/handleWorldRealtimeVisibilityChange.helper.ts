import { sendWorldRealtimePosition } from './SendWorldRealtimePosition.Helper'
import type { WorldRealtimeSession } from './WorldRealtimeSession.Type'

export function handleWorldRealtimeVisibilityChange(
  session: WorldRealtimeSession
) {
  if (!document.hidden) sendWorldRealtimePosition(session)
}
