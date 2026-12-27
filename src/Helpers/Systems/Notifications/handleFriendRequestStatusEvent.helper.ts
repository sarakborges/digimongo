import type { NotifyGameEvent } from './useGameNotifications.type'

export function handleFriendRequestStatusEvent(
  notifyGameEvent: NotifyGameEvent,
  event: Event
) {
  const detail = (event as CustomEvent<{ status?: string }>).detail

  if (
    detail.status === 'accepted' ||
    detail.status === 'rejected' ||
    detail.status === 'cancelled' ||
    detail.status === 'removed'
  ) {
    notifyGameEvent({
      type: 'friend-request-status',
      status: detail.status
    })
  }
}
