import { useState } from 'react'

import { FaUserPlus } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'
import {
  formatFriendCode,
  usePlayerFriendActions,
  usePlayerFriends
} from '@/Helpers/Systems/Friends/Index'
import { usePlayerFriendAddSubmit } from '@/Helpers/Systems/Friends/UsePlayerFriendAddSubmit.Hook'
import { usePlayerFriendCodeCopy } from '@/Helpers/Systems/Friends/UsePlayerFriendCodeCopy.Hook'
import { useGameNotificationsStore } from '@/stores/gameNotifications.store'

import { Button } from '@/DesignSystem/Button'
import { Input } from '@/DesignSystem/Input'

import { ScrollArea } from '@/Components/atoms/ScrollArea/Index'
import '@/Components/organisms/FriendAdd/FriendAdd.Style.css'

export function FriendAdd() {
  const [draft, setDraft] = useState('')
  const actions = usePlayerFriendActions()
  const friends = usePlayerFriends()
  const notifyGameEvent = useGameNotificationsStore(
    (state) => state.notifyGameEvent
  )
  const friendCode = friends?.friendCode ?? ''
  const handleSubmit = usePlayerFriendAddSubmit(
    draft,
    setDraft,
    actions.isBusy,
    actions.addFriend
  )
  const handleCopyFriendCode = usePlayerFriendCodeCopy(
    friendCode,
    notifyGameEvent
  )

  return (
    <ScrollArea>
      <div className="player-friend-add-content">
        <form className="player-friend-add-form" onSubmit={handleSubmit}>
          <div className="player-friend-add-input">
            <Input
              id="player-friend-code"
              label={getTexts('GAME_FRIENDS_FRIEND_CODE_LABEL')}
              value={draft}
              type="text"
              placeholder={getTexts('GAME_FRIENDS_FRIEND_CODE_PLACEHOLDER')}
              inputMode="numeric"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              disabled={actions.isBusy}
              onChange={(event) =>
                setDraft(event.target.value.replace(/\D/g, '').slice(0, 12))
              }
            />
          </div>
          <Button
            type="submit"
            size="control"
            aria-label={getTexts('GAME_FRIENDS_ADD_BUTTON')}
            title={getTexts('GAME_FRIENDS_ADD_BUTTON')}
            disabled={actions.isBusy || draft.length !== 12}
          >
            <FaUserPlus aria-hidden="true" />
          </Button>
        </form>
        <div className="player-friend-add-code-card">
          <span className="player-friend-add-code-heading">
            {getTexts('GAME_FRIENDS_YOUR_FRIEND_CODE')}
          </span>
          <strong className="player-friend-add-code-value">
            {formatFriendCode(friendCode)}
          </strong>
          <Button
            type="button"
            fullWidth
            disabled={!friendCode}
            onClick={handleCopyFriendCode}
          >
            {getTexts('GAME_FRIENDS_COPY_FRIEND_CODE')}
          </Button>
        </div>
      </div>
    </ScrollArea>
  )
}
