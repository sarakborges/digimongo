import type { FC } from 'react'

import { FaUser } from 'react-icons/fa6'

import './PlayerProfileIdentity.style.css'

type PlayerProfileIdentityProps = {
  name: string
}

export const PlayerProfileIdentity: FC<PlayerProfileIdentityProps> = ({
  name
}) => (
  <section className="player-profile-identity">
    <div className="player-profile-identity-avatar">
      <FaUser aria-hidden="true" />
    </div>
    <h1>{name}</h1>
  </section>
)
