import { useCallback } from 'react'

import type { GameNotification } from '../../../Types'
import { getGameNotificationToastMessages } from './getGameNotificationToastMessages.helper'

export function useNotifyGameEvent(
  enqueueGameToast: (message: string) => void
) {
  return useCallback(
    (notification: GameNotification) => {
      getGameNotificationToastMessages(notification).forEach(enqueueGameToast)
    },
    [enqueueGameToast]
  )
}
