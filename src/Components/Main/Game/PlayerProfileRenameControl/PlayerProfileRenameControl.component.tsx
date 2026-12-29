import { useId, useState } from 'react'

import { FaPencil } from 'react-icons/fa6'

import { Input } from '@/DesignSystem/Input'

import { getTexts } from '@/Helpers/Language'
import { isPlayerCloudConflictError } from '@/Helpers/Systems/PlayerCloud'

import { Button } from '@/DesignSystem/Button'

import { GameConfirmationButtons } from '@/Components/Main/Game/GameConfirmationButtons'
import { NameEditModal } from '@/Components/Main/Game/NameEditModal'
import '@/Components/Main/Game/PlayerProfileRenameControl/PlayerProfileRenameControl.style.css'
import type { PlayerProfileRenameControlProps } from '@/Components/Main/Game/PlayerProfileRenameControl/PlayerProfileRenameControl.type'

export function PlayerProfileRenameControl({
  name,
  onRename
}: PlayerProfileRenameControlProps) {
  const inputId = useId()
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState(name)
  const [error, setError] = useState('')

  async function save() {
    setError('')
    try {
      if (await onRename(draft)) {
        setOpen(false)
      } else {
        setError(getTexts('GAME_PLAYER_PROFILE_NAME_SAVE_ERROR'))
      }
    } catch (reason) {
      setError(
        getTexts(
          isPlayerCloudConflictError(reason)
            ? 'GAME_PLAYER_PROFILE_NAME_TAKEN'
            : 'GAME_PLAYER_PROFILE_NAME_SAVE_ERROR'
        )
      )
    }
  }

  return (
    <>
      <Button
        type="button"
        size="control-mini"
        aria-label={getTexts('GAME_PLAYER_PROFILE_RENAME_NAME_LABEL')}
        title={getTexts('GAME_PLAYER_PROFILE_RENAME_NAME_LABEL')}
        onClick={() => {
          setDraft(name)
          setError('')
          setOpen(true)
        }}
      >
        <FaPencil aria-hidden="true" />
      </Button>
      {open && (
        <NameEditModal
          title={getTexts('GAME_PLAYER_PROFILE_RENAME_NAME_TITLE')}
          onSave={save}
        >
          <Input
            id={inputId}
            label={getTexts('GAME_PLAYER_PROFILE_NAME_INPUT_LABEL')}
            value={draft}
            required
            autoComplete="off"
            autoFocus
            onChange={(event) => {
              setDraft(event.target.value)
              setError('')
            }}
          />
          {error ? (
            <p className="player-profile-rename-control-error" role="alert">
              {error}
            </p>
          ) : null}
          <GameConfirmationButtons
            cancelLabel={getTexts('GAME_PLAYER_PROFILE_CANCEL_NAME_LABEL')}
            confirmLabel={getTexts('GAME_PLAYER_PROFILE_SAVE_NAME_LABEL')}
            onCancel={() => {
              setDraft(name)
              setError('')
              setOpen(false)
            }}
            confirmType="submit"
          />
        </NameEditModal>
      )}
    </>
  )
}
