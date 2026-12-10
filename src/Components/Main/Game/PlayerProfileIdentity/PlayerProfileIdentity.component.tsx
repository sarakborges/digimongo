import type { FC } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { FaPencil, FaUser } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './PlayerProfileIdentity.style.css'

type PlayerProfileIdentityProps = {
  name: string
  onRequestRename: () => void
}

export const PlayerProfileIdentity: FC<PlayerProfileIdentityProps> = ({
  name,
  onRequestRename
}) => (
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
        onClick={onRequestRename}
      >
        <FaPencil aria-hidden="true" />
      </Button>
    </div>
  </section>
)
