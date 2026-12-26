import { sendWorldRealtimePosition } from './sendWorldRealtimePosition.helper'
import type { WorldRealtimeSession } from './WorldRealtimeSession.type'

export function handleWorldRealtimeVisibilityChange(
  session: WorldRealtimeSession
) {
  if (!document.hidden) sendWorldRealtimePosition(session)
}
