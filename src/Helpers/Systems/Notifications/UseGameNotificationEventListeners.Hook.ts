import { useEffect } from 'react'

import { handleFriendRequestReceivedEvent } from './HandleFriendRequestReceivedEvent.Helper'
import { handleFriendRequestStatusEvent } from './HandleFriendRequestStatusEvent.Helper'
import { handlePlayerCloudRequestFailedEvent } from './HandlePlayerCloudRequestFailedEvent.Helper'
import type { NotifyGameEvent } from './UseGameNotifications.Type'

import {
  FRIEND_REQUEST_RECEIVED_EVENT,
  FRIEND_REQUEST_STATUS_EVENT
} from '@/Constants/Friends.Constants'

import { PLAYER_CLOUD_REQUEST_FAILED_EVENT } from '@/Helpers/Systems/PlayerCloud/RequestPlayerCloud.Helper'

export function useGameNotificationEventListeners(
  notifyGameEvent: NotifyGameEvent
) {
  useEffect(() => {
    const requestFailedListener = handlePlayerCloudRequestFailedEvent.bind(
      null,
      notifyGameEvent
    )
    const friendRequestReceivedListener = handleFriendRequestReceivedEvent.bind(
      null,
      notifyGameEvent
    )
    const friendRequestStatusListener = handleFriendRequestStatusEvent.bind(
      null,
      notifyGameEvent
    )

    window.addEventListener(
      PLAYER_CLOUD_REQUEST_FAILED_EVENT,
      requestFailedListener
    )
    window.addEventListener(
      FRIEND_REQUEST_RECEIVED_EVENT,
      friendRequestReceivedListener
    )
    window.addEventListener(
      FRIEND_REQUEST_STATUS_EVENT,
      friendRequestStatusListener
    )

    return () => {
      window.removeEventListener(
        PLAYER_CLOUD_REQUEST_FAILED_EVENT,
        requestFailedListener
      )
      window.removeEventListener(
        FRIEND_REQUEST_RECEIVED_EVENT,
        friendRequestReceivedListener
      )
      window.removeEventListener(
        FRIEND_REQUEST_STATUS_EVENT,
        friendRequestStatusListener
      )
    }
  }, [notifyGameEvent])
}
