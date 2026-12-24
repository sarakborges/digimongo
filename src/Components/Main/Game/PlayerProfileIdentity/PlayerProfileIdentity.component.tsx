import { PlayerProfileRenameControl } from '../PlayerProfileRenameControl'
import type { PlayerProfileIdentityProps } from './PlayerProfileIdentity.type'
import { FaUser } from 'react-icons/fa6'

import './PlayerProfileIdentity.style.css'

export function PlayerProfileIdentity({
  name,
  onRename,
  readOnly = false
}: PlayerProfileIdentityProps) {
  return (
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
}
