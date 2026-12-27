import { FaUser } from 'react-icons/fa6'

import '@/Components/Main/Game/PlayerAvatarIcon/PlayerAvatarIcon.style.css'

export function PlayerAvatarIcon() {
  return (
    <span className="player-avatar-icon">
      <FaUser aria-hidden="true" />
    </span>
  )
}
