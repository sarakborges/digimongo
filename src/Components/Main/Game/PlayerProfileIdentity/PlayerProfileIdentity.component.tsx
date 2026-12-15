import { type FC, useState } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { NameEditModal } from '../NameEditModal'
import { FaPencil, FaUser } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'
import { isPlayerCloudConflictError } from '../../../../Helpers/Systems/PlayerCloud/requestPlayerCloud.helper'

import './PlayerProfileIdentity.style.css'

type PlayerProfileIdentityProps = {
  name: string
  onRename: (name: string) => boolean | Promise<boolean>
}

export const PlayerProfileIdentity: FC<PlayerProfileIdentityProps> = ({
  name,
  onRename
}) => {
  const [renameModalOpen, setRenameModalOpen] = useState(false)
  const [nameDraft, setNameDraft] = useState(name)
  const [renameError, setRenameError] = useState('')

  function openRenameModal() {
    setNameDraft(name)
    setRenameError('')
    setRenameModalOpen(true)
  }

  function cancelRename() {
    setNameDraft(name)
    setRenameError('')
    setRenameModalOpen(false)
  }

  async function saveRename() {
    setRenameError('')

    try {
      if (await onRename(nameDraft)) {
        setRenameModalOpen(false)
      } else {
        setRenameError(getTexts('GAME_PLAYER_PROFILE_NAME_SAVE_ERROR'))
      }
    } catch (error) {
      setRenameError(
        getTexts(
          isPlayerCloudConflictError(error)
            ? 'GAME_PLAYER_PROFILE_NAME_TAKEN'
            : 'GAME_PLAYER_PROFILE_NAME_SAVE_ERROR'
        )
      )
    }
  }

  return (
    <section className="player-profile-identity">
      <div className="player-profile-identity-avatar">
        <FaUser aria-hidden="true" />
      </div>
      <div className="player-profile-identity-name-row">
        <h1>
          <span>{name}</span>
        </h1>
        <Button
          type="button"
          className="game-control-button player-profile-identity-edit"
          aria-label={getTexts('GAME_PLAYER_PROFILE_RENAME_NAME_LABEL')}
          title={getTexts('GAME_PLAYER_PROFILE_RENAME_NAME_LABEL')}
          onClick={openRenameModal}
        >
          <FaPencil aria-hidden="true" />
        </Button>
      </div>
      <NameEditModal
        open={renameModalOpen}
        title={getTexts('GAME_PLAYER_PROFILE_RENAME_NAME_TITLE')}
        inputId="player-name-edit"
        inputLabel={getTexts('GAME_PLAYER_PROFILE_NAME_INPUT_LABEL')}
        value={nameDraft}
        required
        saveLabel={getTexts('GAME_PLAYER_PROFILE_SAVE_NAME_LABEL')}
        cancelLabel={getTexts('GAME_PLAYER_PROFILE_CANCEL_NAME_LABEL')}
        onChange={(value) => {
          setNameDraft(value)
          setRenameError('')
        }}
        onCancel={cancelRename}
        onSave={saveRename}
        operationFeedback={
          renameError ? (
            <p className="player-profile-identity-error" role="alert">
              {renameError}
            </p>
          ) : null
        }
      />
    </section>
  )
}
