import { useState } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import type {
  GameNotification,
  PlayerFriendGiftActionResult,
  PlayerFriendProfile
} from '../../../../Types'
import { FaGift, FaUserMinus } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

type PlayerFriendProfileActionsProps = {
  profile: PlayerFriendProfile | null
  isLoading: boolean
  isBusy: boolean
  onSendGift: () => Promise<PlayerFriendGiftActionResult>
  onOpenGift: () => Promise<PlayerFriendGiftActionResult>
  notifyGameEvent: (notification: GameNotification) => void
  friendshipId: string
  onRemoveFriend: (friendshipId: string) => Promise<boolean>
  onBack: () => void
}

export function PlayerFriendProfileActions({
  profile,
  isLoading,
  isBusy,
  onSendGift,
  onOpenGift,
  notifyGameEvent,
  friendshipId,
  onRemoveFriend,
  onBack
}: PlayerFriendProfileActionsProps) {
  const [feedback, setFeedback] = useState('')
  const giftReceived = profile?.giftStatus === 'received'
  const giftSent = profile?.giftStatus === 'sent'
  const giftSentToday = profile?.giftStatus === 'sent-today'
  const giftDisabled =
    isLoading ||
    isBusy ||
    giftSent ||
    giftSentToday ||
    (!giftReceived && (profile?.availableGifts ?? 0) <= 0)
  const giftLabel = giftReceived
    ? 'GAME_FRIENDS_GIFT_OPEN_LABEL'
    : giftSent
      ? 'GAME_FRIENDS_GIFT_PENDING_LABEL'
      : giftSentToday
        ? 'GAME_FRIENDS_GIFT_SENT_TODAY_LABEL'
        : 'GAME_FRIENDS_GIFT_SEND_LABEL'

  async function handleGiftAction() {
    setFeedback('')
    try {
      const result = await (giftReceived ? onOpenGift() : onSendGift())
      if (giftReceived && result.rewards) {
        notifyGameEvent({ type: 'friend-gift-opened', rewards: result.rewards })
      } else if (!giftReceived) {
        notifyGameEvent({ type: 'friend-gift-sent' })
      }
    } catch {
      setFeedback(getTexts('GAME_FRIENDS_GIFT_ACTION_ERROR'))
    }
  }

  async function handleRemoveFriend() {
    if (await onRemoveFriend(friendshipId)) onBack()
  }

  return (
    <>
      {feedback && (
        <p className="player-friend-profile-actions-feedback" role="status">
          {feedback}
        </p>
      )}
      <div className="player-friend-profile-actions">
        <Button
          type="button"
          size="control"
          className="player-friend-profile-gift"
          aria-label={getTexts(giftLabel)}
          title={getTexts(giftLabel)}
          disabled={giftDisabled}
          onClick={handleGiftAction}
        >
          <FaGift aria-hidden="true" />
        </Button>
        <Button
          type="button"
          size="control"
          className="player-friend-profile-remove"
          aria-label={getTexts('GAME_FRIENDS_REMOVE_FRIEND_LABEL')}
          title={getTexts('GAME_FRIENDS_REMOVE_FRIEND_LABEL')}
          disabled={isBusy}
          onClick={handleRemoveFriend}
        >
          <FaUserMinus aria-hidden="true" />
        </Button>
      </div>
    </>
  )
}
