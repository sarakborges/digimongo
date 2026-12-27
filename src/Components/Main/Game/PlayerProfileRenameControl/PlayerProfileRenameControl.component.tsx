import { useState } from 'react'

import { FaPencil } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'
import { isPlayerCloudConflictError } from '@/Helpers/Systems/PlayerCloud'

import { Button } from '@/DesignSystem/Button'

import { NameEditModal } from '@/Components/Main/Game/NameEditModal'
import '@/Components/Main/Game/PlayerProfileRenameControl/PlayerProfileRenameControl.style.css'
import type { PlayerProfileRenameControlProps } from '@/Components/Main/Game/PlayerProfileRenameControl/PlayerProfileRenameControl.type'

export function PlayerProfileRenameControl({
  name,
  onRename
}: PlayerProfileRenameControlProps) {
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
      <NameEditModal
        open={open}
        title={getTexts('GAME_PLAYER_PROFILE_RENAME_NAME_TITLE')}
        inputId="player-name-edit"
        inputLabel={getTexts('GAME_PLAYER_PROFILE_NAME_INPUT_LABEL')}
        value={draft}
        required
        saveLabel={getTexts('GAME_PLAYER_PROFILE_SAVE_NAME_LABEL')}
        cancelLabel={getTexts('GAME_PLAYER_PROFILE_CANCEL_NAME_LABEL')}
        onChange={(value) => {
          setDraft(value)
          setError('')
        }}
        onCancel={() => {
          setDraft(name)
          setError('')
          setOpen(false)
        }}
        onSave={save}
        operationFeedback={
          error ? (
            <p className="player-profile-rename-control-error" role="alert">
              {error}
            </p>
          ) : null
        }
      />
    </>
  )
}
