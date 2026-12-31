import type { FC } from 'react'

import { FaUser } from 'react-icons/fa6'

import '@/Components/Main/Game/ProfileIdentity/ProfileIdentity.style.css'
import type { ProfileIdentityProps } from '@/Components/Main/Game/ProfileIdentity/ProfileIdentity.type'
import { PlayerProfileRenameControl } from '@/Components/Main/Game/PlayerProfileRenameControl'

export const ProfileIdentity: FC<ProfileIdentityProps> = ({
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
