import type { NotifyGameEvent } from './useGameNotifications.type'

export function handlePlayerCloudRequestFailedEvent(
  notifyGameEvent: NotifyGameEvent,
  event: Event
) {
  const detail = (event as CustomEvent<{ message?: string }>).detail

  notifyGameEvent({
    type: 'request-failed',
    message: detail.message
  })
}
