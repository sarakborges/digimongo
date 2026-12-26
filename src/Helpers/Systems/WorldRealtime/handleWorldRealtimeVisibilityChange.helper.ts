import type { WorldRealtimeSession } from './WorldRealtimeSession.type'
import { sendWorldRealtimePosition } from './sendWorldRealtimePosition.helper'

export function handleWorldRealtimeVisibilityChange(
  session: WorldRealtimeSession
) {
  if (!document.hidden) sendWorldRealtimePosition(session)
}
