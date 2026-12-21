import { useEffect, useRef } from 'react'

import type { Coordinates, WorldSnapshot } from '../../../Types'
import {
  getPlayerCloudAccessToken,
  getPlayerCloudApiBaseUrl,
  refreshPlayerFriendsState
} from '../PlayerCloud/playerCloudStore.helper'
import { parseWorldSnapshot } from './parseWorldSnapshot.helper'
import {
  clearWorldRealtimeConnection,
  consumePlayerFriendsRealtimeMessage,
  setWorldRealtimeConnection
} from './playerFriendsRealtime.helper'

import {
  FRIENDS_UPDATED_EVENT,
  FRIEND_REQUEST_RECEIVED_EVENT,
  FRIEND_REQUEST_STATUS_EVENT
} from '../../../Constants/Friends.constants'

type UseWorldRealtimeProps = {
  enabled: boolean
  position: Coordinates | null
  onWorldSnapshot: (snapshot: WorldSnapshot) => void
}

type RealtimeMessage = {
  type?: string
  accessPoints?: unknown
  dungeons?: unknown
  spawns?: unknown
  code?: string
  requesterName?: string
}

const POSITION_SYNC_INTERVAL_MS = 5000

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

    let active = true
    let socket: WebSocket | null = null
    let reconnectTimeout: number | null = null
    let positionInterval: number | null = null
    let reconnectDelay = 1000
    let authenticated = false
    let hasAnnouncedBootstrapSnapshot = false

    const clearPositionInterval = () => {
      if (positionInterval !== null) {
        window.clearInterval(positionInterval)
        positionInterval = null
      }
    }

    const sendPosition = () => {
      const currentSocket = socket
      const currentPosition = positionRef.current

      if (
        !authenticated ||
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
          ...(!hasAnnouncedBootstrapSnapshot
            ? { bootstrapSnapshotLoaded: true }
            : {})
        })
      )
      hasAnnouncedBootstrapSnapshot = true
    }

    const scheduleReconnect = () => {
      if (!active || reconnectTimeout !== null) return

      reconnectTimeout = window.setTimeout(() => {
        reconnectTimeout = null
        connect()
      }, reconnectDelay)
      reconnectDelay = Math.min(reconnectDelay * 2, 30000)
    }

    const connect = () => {
      if (!active || socket?.readyState === WebSocket.CONNECTING) return

      if (!navigator.onLine) {
        scheduleReconnect()
        return
      }

      const accessToken = getPlayerCloudAccessToken()

      if (!accessToken) return

      const socketUrl = new URL('/api/realtime', baseUrl)
      socketUrl.protocol = socketUrl.protocol === 'https:' ? 'wss:' : 'ws:'

      hasAnnouncedBootstrapSnapshot = false
      const connection = new WebSocket(socketUrl)
      socket = connection
      setWorldRealtimeConnection(connection, false)

      connection.addEventListener('open', () => {
        if (!active || socket !== connection) return

        connection.send(JSON.stringify({ type: 'authenticate', accessToken }))
      })

      connection.addEventListener('message', (event) => {
        if (!active || socket !== connection) return

        let message: RealtimeMessage

        try {
          message = JSON.parse(String(event.data)) as RealtimeMessage
        } catch {
          console.warn('The realtime server returned an invalid message.')
          return
        }

        if (consumePlayerFriendsRealtimeMessage(message)) return

        if (message.type === 'authenticated') {
          authenticated = true
          setWorldRealtimeConnection(connection, true)
          reconnectDelay = 1000
          sendPosition()
          clearPositionInterval()
          positionInterval = window.setInterval(
            sendPosition,
            POSITION_SYNC_INTERVAL_MS
          )
          return
        }

        if (message.type === 'world.snapshot') {
          const snapshot = parseWorldSnapshot(message)

          if (snapshot) {
            onWorldSnapshotRef.current(snapshot)
          } else {
            console.warn(
              'The realtime server returned an invalid world snapshot.'
            )
          }

          return
        }

        if (message.type === 'friends.gift.updated') {
          void refreshPlayerFriendsState().catch((error) => {
            console.error(
              'Could not refresh friends after a gift update.',
              error
            )
          })
          window.dispatchEvent(new Event(FRIENDS_UPDATED_EVENT))
          return
        }

        if (message.type === 'friends.removed') {
          void refreshPlayerFriendsState().catch((error) => {
            console.error(
              'Could not refresh friends after a realtime update.',
              error
            )
          })
          window.dispatchEvent(
            new CustomEvent(FRIEND_REQUEST_STATUS_EVENT, {
              detail: { status: 'removed' }
            })
          )
          return
        }

        if (message.type?.startsWith('friends.request.')) {
          void refreshPlayerFriendsState().catch((error) => {
            console.error(
              'Could not refresh friends after a realtime update.',
              error
            )
          })
          window.dispatchEvent(new Event(FRIENDS_UPDATED_EVENT))
        }

        if (message.type === 'friends.request.created') {
          window.dispatchEvent(
            new CustomEvent(FRIEND_REQUEST_RECEIVED_EVENT, {
              detail: { requesterName: message.requesterName }
            })
          )
          return
        }

        if (message.type === 'friends.request.accepted') {
          window.dispatchEvent(
            new CustomEvent(FRIEND_REQUEST_STATUS_EVENT, {
              detail: { status: 'accepted' }
            })
          )
          return
        }

        if (message.type === 'friends.request.rejected') {
          window.dispatchEvent(
            new CustomEvent(FRIEND_REQUEST_STATUS_EVENT, {
              detail: { status: 'rejected' }
            })
          )
          return
        }

        if (message.type === 'friends.request.cancelled') {
          window.dispatchEvent(
            new CustomEvent(FRIEND_REQUEST_STATUS_EVENT, {
              detail: { status: 'cancelled' }
            })
          )
          return
        }

        if (message.type === 'error') {
          console.warn('World realtime synchronization failed:', message.code)
        }
      })

      connection.addEventListener('close', () => {
        clearWorldRealtimeConnection(connection)
        if (socket === connection) socket = null
        authenticated = false
        clearPositionInterval()
        scheduleReconnect()
      })

      connection.addEventListener('error', () => {
        connection.close()
      })
    }

    const handleOnline = () => {
      if (reconnectTimeout !== null) {
        window.clearTimeout(reconnectTimeout)
        reconnectTimeout = null
      }

      connect()
    }

    const handleOffline = () => {
      socket?.close(1001, 'Network unavailable')
    }

    const handleVisibilityChange = () => {
      if (!document.hidden) sendPosition()
    }

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    document.addEventListener('visibilitychange', handleVisibilityChange)

    connect()

    return () => {
      active = false
      authenticated = false
      clearPositionInterval()

      if (reconnectTimeout !== null) {
        window.clearTimeout(reconnectTimeout)
      }

      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      if (socket) {
        clearWorldRealtimeConnection(socket)
        socket.close(1000, 'World session ended')
      }
      socket = null
    }
  }, [enabled])
}
