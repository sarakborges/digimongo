import { type FormEvent, useState } from 'react'

import { FaUserPlus } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'
import {
  formatFriendCode,
  usePlayerFriendActions,
  usePlayerFriends
} from '@/Helpers/Systems/Friends'

import { Button } from '@/DesignSystem/Button'
import { Input } from '@/DesignSystem/Input'

import { GameScreenScrollArea } from '@/Components/Main/Game/GameScreenScrollArea'
import '@/Components/Main/Game/PlayerFriendAdd/PlayerFriendAdd.style.css'

export function PlayerFriendAdd() {
  const [draft, setDraft] = useState('')
  const actions = usePlayerFriendActions()
  const friends = usePlayerFriends()
  const friendCode = friends?.friendCode ?? ''

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const normalizedCode = draft.replace(/\D/g, '').slice(0, 12)
    if (normalizedCode.length !== 12 || actions.isBusy) return
    if (await actions.addFriend(normalizedCode)) setDraft('')
  }

  async function handleCopyFriendCode() {
    try {
      await navigator.clipboard.writeText(friendCode)
      actions.notifyGameEvent({ type: 'friend-code-copy-result', success: true })
    } catch {
      actions.notifyGameEvent({ type: 'friend-code-copy-result', success: false })
    }
  }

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
