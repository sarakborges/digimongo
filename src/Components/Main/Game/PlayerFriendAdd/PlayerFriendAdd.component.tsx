import { type FormEvent, useState } from 'react'

import { FaUserPlus } from 'react-icons/fa6'

import { Button } from '../../../../DesignSystem/Button'
import { Input } from '../../../../DesignSystem/Input'

import { getTexts } from '../../../../Helpers/Language'
import { formatFriendCode } from '../../../../Helpers/Systems/Friends'

import './PlayerFriendAdd.style.css'

type PlayerFriendAddProps = {
  friendCode: string
  disabled: boolean
  onAdd: (friendCode: string) => Promise<boolean>
}

export function PlayerFriendAdd({
  friendCode,
  disabled,
  onAdd
}: PlayerFriendAddProps) {
  const [draft, setDraft] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (draft.length !== 12 || disabled) return
    if (await onAdd(draft)) setDraft('')
  }

  return (
    <div className="player-friend-add">
      <form className="player-friend-add-form" onSubmit={handleSubmit}>
        <Input
          id="player-friend-code"
          label={getTexts('GAME_FRIENDS_FRIEND_CODE_LABEL')}
          value={draft}
          placeholder={getTexts('GAME_FRIENDS_FRIEND_CODE_PLACEHOLDER')}
          inputMode="numeric"
          autoComplete="off"
          maxLength={20}
          disabled={disabled}
          onChange={(event) =>
            setDraft(event.target.value.replace(/\D/g, '').slice(0, 12))
          }
        />
        <Button type="submit" disabled={disabled || draft.length !== 12}>
          <FaUserPlus aria-hidden="true" />
          {getTexts('GAME_FRIENDS_ADD_BUTTON')}
        </Button>
      </form>
      <div className="player-friend-add-own-code">
        <span>{getTexts('GAME_FRIENDS_YOUR_FRIEND_CODE')}</span>
        <strong>{formatFriendCode(friendCode)}</strong>
      </div>
    </div>
  )
}
