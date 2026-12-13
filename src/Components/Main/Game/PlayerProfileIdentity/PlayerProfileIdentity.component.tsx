import { type FC, useState } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { NameEditModal } from '../NameEditModal'
import { FaPencil, FaUser } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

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

  function openRenameModal() {
    setNameDraft(name)
    setRenameModalOpen(true)
  }

  function cancelRename() {
    setNameDraft(name)
    setRenameModalOpen(false)
  }

  async function saveRename() {
    if (await onRename(nameDraft)) {
      setRenameModalOpen(false)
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
        onChange={setNameDraft}
        onCancel={cancelRename}
        onSave={saveRename}
      />
    </section>
  )
}
