import { type FC, type FormEvent, useState } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { Input } from '../../../../DesignSystem/Input'
import { Modal } from '../../../../DesignSystem/Modal'

import { getTexts } from '../../../../Helpers/Language'

import './PlayerNameModal.style.css'

type PlayerNameModalProps = {
  error: string
  onSubmit: (name: string) => void
}

export const PlayerNameModal: FC<PlayerNameModalProps> = ({
  error,
  onSubmit
}) => {
  const [playerName, setPlayerName] = useState('')
  const normalizedName = playerName.trim()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!normalizedName) {
      return
    }

    onSubmit(normalizedName)
  }

  return (
    <Modal label={getTexts('ONBOARDING_CREATE_PROFILE_LABEL')}>
      <form className="player-name-modal" onSubmit={handleSubmit}>
        <h2 className="player-name-modal-title">
          {getTexts('ONBOARDING_PLAYER_NAME_QUESTION')}
        </h2>

        <Input
          id="player-name"
          name="playerName"
          label={getTexts('ONBOARDING_PLAYER_NAME_LABEL')}
          value={playerName}
          placeholder={getTexts('ONBOARDING_PLAYER_NAME_PLACEHOLDER')}
          autoComplete="nickname"
          autoFocus
          required
          onChange={(event) => setPlayerName(event.target.value)}
        />

        {error && (
          <p className="player-name-modal-error" role="alert">
            {error}
          </p>
        )}

        <Button
          type="submit"
          className="player-name-modal-submit"
          disabled={!normalizedName}
        >
          {getTexts('ONBOARDING_CONTINUE')}
        </Button>
      </form>
    </Modal>
  )
}
