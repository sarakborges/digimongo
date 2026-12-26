import { useEffect, useRef } from 'react'

import { getPlayerCloudApiBaseUrl } from '../PlayerCloud/playerCloudStore.helper'
import type { UseWorldRealtimeProps } from './UseWorldRealtimeProps.type'
import type { WorldRealtimeSession } from './WorldRealtimeSession.type'
import { cleanupWorldRealtimeSession } from './cleanupWorldRealtimeSession.helper'
import { connectWorldRealtime } from './connectWorldRealtime.helper'
import { handleWorldRealtimeOffline } from './handleWorldRealtimeOffline.helper'
import { handleWorldRealtimeOnline } from './handleWorldRealtimeOnline.helper'
import { handleWorldRealtimeVisibilityChange } from './handleWorldRealtimeVisibilityChange.helper'

export function useWorldRealtime({
  enabled,
  position,
  onWorldSnapshot
}: UseWorldRealtimeProps) {
  const positionRef = useRef(position)
  const onWorldSnapshotRef = useRef(onWorldSnapshot)

  positionRef.current = position
  onWorldSnapshotRef.current = onWorldSnapshot

  useEffect(() => {
    if (!enabled) return

    const baseUrl = getPlayerCloudApiBaseUrl()

    if (!baseUrl) return

    const session: WorldRealtimeSession = {
      baseUrl,
      positionRef,
      onWorldSnapshotRef,
      active: true,
      socket: null,
      reconnectTimeout: null,
      positionInterval: null,
      reconnectDelay: 1000,
      authenticated: false,
      hasAnnouncedBootstrapSnapshot: false
    }
    const listeners = new AbortController()

    window.addEventListener(
      'online',
      () => handleWorldRealtimeOnline(session),
      { signal: listeners.signal }
    )
    window.addEventListener(
      'offline',
      () => handleWorldRealtimeOffline(session),
      { signal: listeners.signal }
    )
    document.addEventListener(
      'visibilitychange',
      () => handleWorldRealtimeVisibilityChange(session),
      { signal: listeners.signal }
    )

    connectWorldRealtime(session)

    return () => {
      listeners.abort()
      cleanupWorldRealtimeSession(session)
    }
  }, [enabled])
}
