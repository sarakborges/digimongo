import { FaUser } from 'react-icons/fa6'
import type { PlayerProfileHeaderProps } from './PlayerProfileHeader.type'

import './PlayerProfileHeader.style.css'

export function PlayerProfileHeader({ name }: PlayerProfileHeaderProps) {
  return (
    <section className="player-profile-screen-hero">
      <div className="player-profile-screen-identity">
        <div className="player-profile-screen-token">
          <span className="player-profile-screen-avatar">
            <FaUser aria-hidden="true" />
          </span>
        </div>
        <h1>{name}</h1>
      </div>
    </section>
  )
}
