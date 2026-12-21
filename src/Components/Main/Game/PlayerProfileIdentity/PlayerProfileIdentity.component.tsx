import type { FC } from 'react'

import { PlayerProfileRenameControl } from '../PlayerProfileRenameControl'
import { FaUser } from 'react-icons/fa6'

import './PlayerProfileIdentity.style.css'

type PlayerProfileIdentityProps = {
  name: string
  onRename?: (name: string) => boolean | Promise<boolean>
  readOnly?: boolean
}

export const PlayerProfileIdentity: FC<PlayerProfileIdentityProps> = ({
  name,
  onRename,
  readOnly = false
}) => (
  <section className="player-profile-identity">
    <div className="player-profile-identity-avatar">
      <FaUser aria-hidden="true" />
    </div>
    <div className="player-profile-identity-name-row">
      <h1>
        <span>{name}</span>
      </h1>
      {!readOnly && onRename && (
        <PlayerProfileRenameControl name={name} onRename={onRename} />
      )}
    </div>
  </section>
)
