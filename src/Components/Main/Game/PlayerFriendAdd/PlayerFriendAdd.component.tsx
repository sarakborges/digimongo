import { type FormEvent, useState } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { Input } from '../../../../DesignSystem/Input'
import type { GameNotification } from '../../../../Types'
import { GameScreenScrollArea } from '../GameScreenScrollArea'
import { GameScreenContentPanel } from '../GameScreenContentPanel'
import { FaUserPlus } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'
import { formatFriendCode } from '../../../../Helpers/Systems/Friends'

import './PlayerFriendAdd.style.css'

type PlayerFriendAddProps = {
  friendCode: string
  disabled: boolean
  onAdd: (friendCode: string) => Promise<boolean>
  notifyGameEvent: (notification: GameNotification) => void
}

export function PlayerFriendAdd({
  friendCode,
  disabled,
  onAdd,
  notifyGameEvent
}: PlayerFriendAddProps) {
  const [draft, setDraft] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const normalizedCode = draft.replace(/\D/g, '').slice(0, 12)
    if (normalizedCode.length !== 12 || disabled) return
    if (await onAdd(normalizedCode)) setDraft('')
  }

  async function handleCopyFriendCode() {
    try {
      await navigator.clipboard.writeText(friendCode)
      notifyGameEvent({ type: 'friend-code-copy-result', success: true })
    } catch {
      notifyGameEvent({ type: 'friend-code-copy-result', success: false })
    }
  }

  return (
    <GameScreenContentPanel role="tabpanel">
      <GameScreenScrollArea gutter="wide">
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
              disabled={disabled}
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
            disabled={disabled || draft.length !== 12}
          >
            <FaUserPlus aria-hidden="true" />
          </Button>
        </form>
        <section className="player-friend-add-own-code game-card">
          <span className="game-ui-heading">
            {getTexts('GAME_FRIENDS_YOUR_FRIEND_CODE')}
          </span>
          <strong>{formatFriendCode(friendCode)}</strong>
          <Button
            type="button"
            className="player-friend-add-copy"
            disabled={!friendCode}
            onClick={handleCopyFriendCode}
          >
            {getTexts('GAME_FRIENDS_COPY_FRIEND_CODE')}
          </Button>
        </section>
      </GameScreenScrollArea>
    </GameScreenContentPanel>
  )
}
