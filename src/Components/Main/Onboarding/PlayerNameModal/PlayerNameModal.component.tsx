import { type FC, type FormEvent, useState } from 'react'

import { Button } from '@/DesignSystem/Button'
import { Input } from '@/DesignSystem/Input'
import { Modal } from '@/DesignSystem/Modal'
import type { PlayerNameModalProps } from '@/Components/Main/Onboarding/PlayerNameModal/PlayerNameModal.type'

import { getTexts } from '@/Helpers/Language'

import '@/Components/Main/Onboarding/PlayerNameModal/PlayerNameModal.style.css'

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
        <h2 className="player-name-modal-title" data-modal-slot="title">
          {getTexts('ONBOARDING_PLAYER_NAME_QUESTION')}
        </h2>

        <Input
          id="player-name"
          name="playerName"
          label={getTexts('ONBOARDING_PLAYER_NAME_LABEL')}
          value={playerName}
          variant="modal"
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
          size="action"
          fullWidth
          disabled={!normalizedName}
        >
          {getTexts('ONBOARDING_CONTINUE')}
        </Button>
      </form>
    </Modal>
  )
}
