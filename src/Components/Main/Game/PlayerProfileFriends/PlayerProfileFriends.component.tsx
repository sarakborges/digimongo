import { getTexts } from '../../../../Helpers/Language'

import './PlayerProfileFriends.style.css'

export function PlayerProfileFriends() {
  return (
    <div
      className="player-profile-friends game-screen-tab-panel"
      role="tabpanel"
    >
      <p>{getTexts('GAME_PLAYER_PROFILE_FRIENDS_EMPTY')}</p>
    </div>
  )
}
