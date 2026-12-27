import type { PlayerFriendGiftStatusProps } from '@/Components/Main/Game/PlayerFriendGiftStatus/PlayerFriendGiftStatus.type'
import { FaGift } from 'react-icons/fa6'

import { getTextLocale, getTexts } from '@/Helpers/Language'

import '@/Components/Main/Game/PlayerFriendGiftStatus/PlayerFriendGiftStatus.style.css'

function formatGiftSentAt(value: string) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''

  return new Intl.DateTimeFormat(getTextLocale(), {
    dateStyle: 'short',
    timeStyle: 'short'
  }).format(date)
}

export function PlayerFriendGiftStatus({
  receivedAt,
  sentAt
}: PlayerFriendGiftStatusProps) {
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
