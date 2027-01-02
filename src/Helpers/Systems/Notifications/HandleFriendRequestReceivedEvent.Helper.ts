import type { NotifyGameEvent } from './UseGameNotifications.Type'

export function handleFriendRequestReceivedEvent(
  notifyGameEvent: NotifyGameEvent,
  event: Event
) {
  const detail = (event as CustomEvent<{ requesterName?: string }>).detail

  notifyGameEvent({
    type: 'friend-request-received',
    requesterName: detail.requesterName
  })
}
