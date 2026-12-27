import type { FC } from 'react'

import { PlayerProfileRenameControl } from '@/Components/Main/Game/PlayerProfileRenameControl'
import type { PlayerProfileIdentityProps } from '@/Components/Main/Game/PlayerProfileIdentity/PlayerProfileIdentity.type'
import { FaUser } from 'react-icons/fa6'

import '@/Components/Main/Game/PlayerProfileIdentity/PlayerProfileIdentity.style.css'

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
