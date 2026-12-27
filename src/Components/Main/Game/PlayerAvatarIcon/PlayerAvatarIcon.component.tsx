import { FaUser } from 'react-icons/fa6'

import '@/Components/Main/Game/PlayerAvatarIcon/PlayerAvatarIcon.style.css'

export function PlayerAvatarIcon() {
  return (
    <span className="game-list-item-leading" data-variant="player-avatar">
      <FaUser aria-hidden="true" />
    </span>
  )
}
