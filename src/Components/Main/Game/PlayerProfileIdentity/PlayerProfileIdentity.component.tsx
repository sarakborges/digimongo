import type { FC } from 'react'

import { FaUser } from 'react-icons/fa6'

import '@/Components/Main/Game/PlayerProfileIdentity/PlayerProfileIdentity.style.css'
import type { PlayerProfileIdentityProps } from '@/Components/Main/Game/PlayerProfileIdentity/PlayerProfileIdentity.type'
import { PlayerProfileRenameControl } from '@/Components/Main/Game/PlayerProfileRenameControl'

export const PlayerProfileIdentity: FC<PlayerProfileIdentityProps> = ({
  name,
  onRename,
  readOnly = false
}) => (
  <section className="player-profile-identity">
    <div className="player-profile-identity-avatar">
      <FaUser data-slot="avatar-icon" aria-hidden="true" />
    </div>
    <div className="player-profile-identity-name-row">
      <h1 data-slot="name">
        <span data-slot="name-label">{name}</span>
      </h1>
      {!readOnly && onRename && (
        <PlayerProfileRenameControl name={name} onRename={onRename} />
      )}
    </div>
  </section>
)
