import { useState } from 'react'

import { FaUserPlus } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'
import {
  formatFriendCode,
  usePlayerFriendActions,
  usePlayerFriends
} from '@/Helpers/Systems/Friends'
import { usePlayerFriendAddSubmit } from '@/Helpers/Systems/Friends/usePlayerFriendAddSubmit.hook'
import { usePlayerFriendCodeCopy } from '@/Helpers/Systems/Friends/usePlayerFriendCodeCopy.hook'

import { Button } from '@/DesignSystem/Button'
import { Input } from '@/DesignSystem/Input'

import { GameScreenScrollArea } from '@/Components/Main/Game/GameScreenScrollArea'
import '@/Components/Main/Game/PlayerFriendAdd/PlayerFriendAdd.style.css'

export function PlayerFriendAdd() {
  const [draft, setDraft] = useState('')
  const actions = usePlayerFriendActions()
  const friends = usePlayerFriends()
  const friendCode = friends?.friendCode ?? ''
  const handleSubmit = usePlayerFriendAddSubmit(
    draft,
    setDraft,
    actions.isBusy,
    actions.addFriend
  )
  const handleCopyFriendCode = usePlayerFriendCodeCopy(
    friendCode,
    actions.notifyGameEvent
  )

  return (
    <GameScreenScrollArea>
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
    </GameScreenScrollArea>
  )
}
