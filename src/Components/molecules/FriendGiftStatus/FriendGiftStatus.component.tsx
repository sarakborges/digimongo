import { FaGift } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'
import { formatGiftSentAt } from '@/Helpers/Systems/Friends/Index'

import '@/Components/molecules/FriendGiftStatus/FriendGiftStatus.style.css'
import type { FriendGiftStatusProps } from '@/Components/molecules/FriendGiftStatus/FriendGiftStatus.type'

export function FriendGiftStatus({
  receivedAt,
  sentAt
}: FriendGiftStatusProps) {
  if (!receivedAt && !sentAt) return null

  return (
    <span className="player-friend-gift-status-group">
      {receivedAt && (
        <span className="player-friend-gift-status" data-state="received">
          <FaGift data-slot="gift-icon" aria-hidden="true" />
          {getTexts('GAME_FRIENDS_GIFT_TO_OPEN_LABEL', {
            '{{DATE}}': formatGiftSentAt(receivedAt)
          })}
        </span>
      )}
      {sentAt && (
        <span
          className="player-friend-gift-status"
          data-state="sent"
          aria-label={getTexts('GAME_FRIENDS_GIFT_PENDING_LABEL')}
          title={formatGiftSentAt(sentAt)}
        >
          <FaGift data-slot="gift-icon" aria-hidden="true" />
          {formatGiftSentAt(sentAt)}
        </span>
      )}
    </span>
  )
}
