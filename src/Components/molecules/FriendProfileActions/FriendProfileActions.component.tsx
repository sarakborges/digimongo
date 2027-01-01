import { useState } from 'react'

import { FaGift, FaUserMinus } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'
import { usePlayerFriendActions } from '@/Helpers/Systems/Friends/Index'
import { useGameNotificationsStore } from '@/stores/gameNotifications.store'
import { usePlayerProfileScreenStore } from '@/stores/playerProfileScreen.store'

import { Button } from '@/DesignSystem/Button'

import type { FriendProfileActionsProps } from '@/Components/molecules/FriendProfileActions/FriendProfileActions.type'
import '@/Components/molecules/FriendProfileActions/FriendProfileActions.style.css'

export function FriendProfileActions({
  friendshipId,
  profileState
}: FriendProfileActionsProps) {
  const [feedback, setFeedback] = useState('')
  const actions = usePlayerFriendActions()
  const notifyGameEvent = useGameNotificationsStore(
    (state) => state.notifyGameEvent
  )
  const selectFriend = usePlayerProfileScreenStore(
    (state) => state.selectFriend
  )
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
        notifyGameEvent({
          type: 'friend-gift-opened',
          rewards: result.rewards
        })
      } else if (!giftReceived) {
        notifyGameEvent({ type: 'friend-gift-sent' })
      }
    } catch {
      setFeedback(getTexts('GAME_FRIENDS_GIFT_ACTION_ERROR'))
    }
  }

  async function handleRemoveFriend() {
    if (await actions.removeFriend(friendshipId)) selectFriend(null)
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
