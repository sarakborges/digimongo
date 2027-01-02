import { getAccessPointRewardToastMessages } from './GetAccessPointRewardToastMessages.Helper'
import { getDigimonDecomposeRewardToastMessages } from './GetDigimonDecomposeRewardToastMessages.Helper'
import { getFriendGiftRewardToastMessages } from './GetFriendGiftRewardToastMessages.Helper'

import type { GameNotification } from '@/Types/Index'

import { getTexts } from '@/Helpers/Language/Index'

export function getGameNotificationToastMessages(
  notification: GameNotification
): string[] {
  switch (notification.type) {
    case 'access-point-rewards':
      return getAccessPointRewardToastMessages(notification.result)
    case 'digimon-decompose-rewards':
      return getDigimonDecomposeRewardToastMessages(notification.result)
    case 'friend-request-sent':
      return [getTexts('GAME_FRIENDS_REQUEST_SENT_TOAST')]
    case 'friend-request-accepted':
      return [getTexts('GAME_FRIENDS_REQUEST_ACCEPTED_TOAST')]
    case 'friend-request-rejected':
      return [getTexts('GAME_FRIENDS_REQUEST_REJECTED_TOAST')]
    case 'friend-request-cancelled':
      return [getTexts('GAME_FRIENDS_REQUEST_REMOVED_TOAST')]
    case 'friend-removed':
      return [getTexts('GAME_FRIENDS_FRIEND_REMOVED_TOAST')]
    case 'friend-gift-sent':
      return [getTexts('GAME_FRIENDS_GIFT_SENT_TOAST')]
    case 'friend-gift-opened':
      return getFriendGiftRewardToastMessages(notification.rewards)
    case 'friend-code-copy-result':
      return [
        getTexts(
          notification.success
            ? 'GAME_FRIENDS_CODE_COPIED_TOAST'
            : 'GAME_FRIENDS_CODE_COPY_FAILED_TOAST'
        )
      ]
    case 'friend-request-received':
      return [
        getTexts('GAME_FRIENDS_NEW_REQUEST_TOAST', {
          '{{NAME}}':
            notification.requesterName ||
            getTexts('GAME_FRIENDS_UNKNOWN_PLAYER')
        })
      ]
    case 'friend-request-status':
      switch (notification.status) {
        case 'accepted':
          return [getTexts('GAME_FRIENDS_REQUEST_ACCEPTED_NOTIFICATION')]
        case 'rejected':
          return [getTexts('GAME_FRIENDS_REQUEST_REJECTED_NOTIFICATION')]
        case 'cancelled':
          return [getTexts('GAME_FRIENDS_REQUEST_CANCELLED_NOTIFICATION')]
        case 'removed':
          return [getTexts('GAME_FRIENDS_REMOVED_NOTIFICATION')]
      }
    case 'request-failed':
      return [
        notification.message?.trim() || getTexts('GAME_REQUEST_FAILED_TOAST')
      ]
    default:
      return []
  }
}
