import { useState, type FC, type FormEvent } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { Input } from '../../../../DesignSystem/Input'
import { Modal } from '../../../../DesignSystem/Modal'

import './PlayerNameModal.style.css'

type PlayerNameModalProps = {
  error: string
  onSubmit: (name: string) => void
}

export const PlayerNameModal: FC<PlayerNameModalProps> = ({ error, onSubmit }) => {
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
    <Modal label="Create your player profile">
      <form className="player-name-modal" onSubmit={handleSubmit}>
        <h2 className="player-name-modal-title">What should we call you?</h2>

        <Input
          id="player-name"
          name="playerName"
          label="Player name"
          value={playerName}
          placeholder="Enter your name"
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
          CONTINUE
        </Button>
      </form>
    </Modal>
  )
}
