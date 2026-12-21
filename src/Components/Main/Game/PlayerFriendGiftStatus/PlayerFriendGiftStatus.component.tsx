import { FaGift } from 'react-icons/fa6'

import { getTextLocale, getTexts } from '../../../../Helpers/Language'

type PlayerFriendGiftStatusProps = {
  receivedAt: string | null
  sentAt: string | null
}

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
    <span className="player-friends-list-gift-status-group">
      {receivedAt && (
        <span className="player-friends-list-gift-status player-friends-list-gift-status-received">
          <FaGift aria-hidden="true" />
          {getTexts('GAME_FRIENDS_GIFT_TO_OPEN_LABEL', {
            '{{DATE}}': formatGiftSentAt(receivedAt)
          })}
        </span>
      )}
      {sentAt && (
        <span
          className="player-friends-list-gift-status player-friends-list-gift-status-sent"
          aria-label={getTexts('GAME_FRIENDS_GIFT_PENDING_LABEL')}
          title={formatGiftSentAt(sentAt)}
        >
          <FaGift aria-hidden="true" />
          {formatGiftSentAt(sentAt)}
        </span>
      )}
    </span>
  )
}
