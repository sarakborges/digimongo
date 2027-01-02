import type { FC } from 'react'

import type { ProfileIdentityProps } from './ProfileIdentity.Type'

import { UserAvatar } from '@/Components/Atoms/UserAvatar/Index'
import { ProfileRenameControl } from '@/Components/Molecules/ProfileRenameControl/Index'

import './ProfileIdentity.Style.css'

export const ProfileIdentity: FC<ProfileIdentityProps> = ({
  name,
  onRename,
  readOnly = false
}) => (
  <section className="player-profile-identity">
    <UserAvatar variant="prominent" />
    <div className="player-profile-identity-name-row">
      <h1 data-slot="name">
        <span data-slot="name-label">{name}</span>
      </h1>
      {!readOnly && onRename && (
        <ProfileRenameControl name={name} onRename={onRename} />
      )}
    </div>
  </section>
)
