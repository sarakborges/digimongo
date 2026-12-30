import { useState } from 'react'

import { FaGift, FaUserMinus } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'
import { usePlayerFriendActions } from '@/Helpers/Systems/Friends'

import { Button } from '@/DesignSystem/Button'

import type { PlayerFriendProfileActionsProps } from '@/Components/Main/Game/PlayerFriendProfileActions/PlayerFriendProfileActions.type'
import '@/Components/Main/Game/PlayerFriendProfileActions/PlayerFriendProfileActions.style.css'

export function PlayerFriendProfileActions({
  friend,
  onBack,
  profileState
}: PlayerFriendProfileActionsProps) {
  const [feedback, setFeedback] = useState('')
  const actions = usePlayerFriendActions()
  const { profile, isBusy: isGiftBusy, sendGift, openGift } = profileState
  const giftReceived = profile?.giftStatus === 'received'
  const giftSent = profile?.giftStatus === 'sent'
  const giftSentToday = profile?.giftStatus === 'sent-today'
  const giftDisabled =
    isGiftBusy ||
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
      const result = await (giftReceived ? openGift() : sendGift())
      if (giftReceived && result.rewards) {
        actions.notifyGameEvent({
          type: 'friend-gift-opened',
          rewards: result.rewards
        })
      } else if (!giftReceived) {
        actions.notifyGameEvent({ type: 'friend-gift-sent' })
      }
    } catch {
      setFeedback(getTexts('GAME_FRIENDS_GIFT_ACTION_ERROR'))
    }
  }

  async function handleRemoveFriend() {
    if (await actions.removeFriend(friend.friendshipId)) onBack()
  }

  return (
    <>
      {feedback && (
        <p className="player-friend-profile-actions-feedback" role="status">
          {feedback}
        </p>
      )}
      <Button
        type="button"
        size="control"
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
        variant="danger"
        data-control="friend-remove"
        aria-label={getTexts('GAME_FRIENDS_REMOVE_FRIEND_LABEL')}
        title={getTexts('GAME_FRIENDS_REMOVE_FRIEND_LABEL')}
        disabled={actions.isBusy}
        onClick={handleRemoveFriend}
      >
        <FaUserMinus aria-hidden="true" />
      </Button>
    </>
  )
}
