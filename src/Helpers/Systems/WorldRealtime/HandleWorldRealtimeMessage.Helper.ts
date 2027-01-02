import { clearWorldRealtimePositionInterval } from './ClearWorldRealtimePositionInterval.Helper'
import { parseWorldSnapshot } from './ParseWorldSnapshot.Helper'
import {
  consumePlayerFriendsRealtimeMessage,
  setWorldRealtimeConnection
} from './PlayerFriendsRealtime.Helper'
import { sendWorldRealtimePosition } from './SendWorldRealtimePosition.Helper'
import { POSITION_SYNC_INTERVAL_MS } from './WorldRealtime.Constants'
import type { WorldRealtimeMessage } from './WorldRealtimeMessage.Type'
import type { WorldRealtimeSession } from './WorldRealtimeSession.Type'

import {
  FRIEND_REQUEST_RECEIVED_EVENT,
  FRIEND_REQUEST_STATUS_EVENT
} from '@/Constants/Friends.Constants'

import { applyPlayerCloudRealtimeState } from '@/Helpers/Systems/PlayerCloud/ApplyPlayerCloudRealtimeState.Helper'
import { applyPlayerFriendsRealtimeState } from '@/Helpers/Systems/PlayerCloud/ApplyPlayerFriendsRealtimeState.Helper'
import { updatePlayerFriendProfile } from '@/Helpers/Systems/PlayerCloud/PlayerCloudStore.Helper'

export function handleWorldRealtimeMessage(
  session: WorldRealtimeSession,
  connection: WebSocket,
  event: MessageEvent
) {
  if (!session.active || session.socket !== connection) return

  let message: WorldRealtimeMessage

  try {
    message = JSON.parse(String(event.data)) as WorldRealtimeMessage
  } catch {
    console.warn('The realtime server returned an invalid message.')
    return
  }

  if (consumePlayerFriendsRealtimeMessage(message)) return

  if (message.type === 'friends.state.updated') {
    applyPlayerFriendsRealtimeState(message.friends)
    return
  }

  if (message.type === 'player.state.updated') {
    applyPlayerCloudRealtimeState(message)
    return
  }

  if (message.type === 'authenticated') {
    session.authenticated = true
    setWorldRealtimeConnection(connection, true)
    session.reconnectDelay = 1000
    sendWorldRealtimePosition(session)
    clearWorldRealtimePositionInterval(session)
    session.positionInterval = window.setInterval(
      () => sendWorldRealtimePosition(session),
      POSITION_SYNC_INTERVAL_MS
    )
    return
  }

  if (message.type === 'world.snapshot') {
    const snapshot = parseWorldSnapshot(message)

    if (snapshot) {
      session.onWorldSnapshotRef.current(snapshot)
    } else {
      console.warn('The realtime server returned an invalid world snapshot.')
    }

    return
  }

  if (message.type === 'friends.profile.updated') {
    if (typeof message.friendId === 'string') {
      updatePlayerFriendProfile(message.friendId, message.profile)
    }
    return
  }

  if (message.type === 'friends.gift.updated') return

  if (message.type === 'friends.removed') {
    window.dispatchEvent(
      new CustomEvent(FRIEND_REQUEST_STATUS_EVENT, {
        detail: { status: 'removed' }
      })
    )
    return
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
}
