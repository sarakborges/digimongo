import { FaUser } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './PlayerProfileHeader.style.css'

type PlayerProfileHeaderProps = {
  name: string
}

export function PlayerProfileHeader({ name }: PlayerProfileHeaderProps) {
  return (
    <section className="player-profile-screen-hero">
      <div className="player-profile-screen-identity">
        <div className="player-profile-button-control player-profile-screen-token">
          <span className="player-profile-button-avatar player-profile-screen-avatar">
            <FaUser aria-hidden="true" />
          </span>
        </div>
        <h1>{name}</h1>
      </div>
    </section>
  )
}
