import { useEffect, useRef } from 'react'

import { cleanupWorldRealtimeSession } from './CleanupWorldRealtimeSession.Helper'
import { connectWorldRealtime } from './ConnectWorldRealtime.Helper'
import { handleWorldRealtimeOffline } from './HandleWorldRealtimeOffline.Helper'
import { handleWorldRealtimeOnline } from './HandleWorldRealtimeOnline.Helper'
import { handleWorldRealtimeVisibilityChange } from './HandleWorldRealtimeVisibilityChange.Helper'
import type { UseWorldRealtimeProps } from './UseWorldRealtimeProps.Type'
import type { WorldRealtimeSession } from './WorldRealtimeSession.Type'

import { getPlayerCloudApiBaseUrl } from '@/Helpers/Systems/PlayerCloud/PlayerCloudStore.Helper'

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
