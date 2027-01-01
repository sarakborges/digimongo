import { FaUser } from 'react-icons/fa6'

import '@/Components/atoms/PlayerAvatarIcon/PlayerAvatarIcon.Style.css'

export function PlayerAvatarIcon() {
  return (
    <span className="player-avatar-icon">
      <FaUser aria-hidden="true" />
    </span>
  )
}
