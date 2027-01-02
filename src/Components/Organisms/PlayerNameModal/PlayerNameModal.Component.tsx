import { useState } from 'react'

import type { PlayerNameModalProps } from './PlayerNameModal.Type'

import { getTexts } from '@/Helpers/Language/Index'

import { Button } from '@/DesignSystem/Button/Index'
import { Input } from '@/DesignSystem/Input/Index'

import { NameEditModal } from '@/Components/Organisms/NameEditModal/Index'

import './PlayerNameModal.Style.css'

export function PlayerNameModal({ error, onSubmit }: PlayerNameModalProps) {
  const [playerName, setPlayerName] = useState('')
  const normalizedName = playerName.trim()

  function handleSave() {
    if (normalizedName) onSubmit(normalizedName)
  }

  return (
    <NameEditModal
      title={getTexts('ONBOARDING_PLAYER_NAME_QUESTION')}
      className="player-name-modal"
      onSave={handleSave}
    >
      <div className="player-name-modal-field">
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
      </div>

      <Button
        type="submit"
        size="action"
        fullWidth
        disabled={!normalizedName}
      >
        {getTexts('ONBOARDING_CONTINUE')}
      </Button>
    </NameEditModal>
  )
}
