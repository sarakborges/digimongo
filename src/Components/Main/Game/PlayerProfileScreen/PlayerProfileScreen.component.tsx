import { useState, type FC } from 'react'
import { FaXmark } from 'react-icons/fa6'

import { Button } from '../../../../DesignSystem/Button'
import { getTexts } from '../../../../Helpers/Language'
import { PlayerProfileActivity } from '../PlayerProfileActivity'
import { PlayerProfileFriends } from '../PlayerProfileFriends'
import { PlayerProfileHeader } from '../PlayerProfileHeader'
import {
  type PlayerProfileTab,
  PlayerProfileTabs
} from '../PlayerProfileTabs'

import './PlayerProfileScreen.style.css'

type PlayerProfileScreenProps = {
  name: string
  experience: number
  digitalEnergy: number
  digimonCount: number
  onClose: () => void
}

export const PlayerProfileScreen: FC<PlayerProfileScreenProps> = ({
  name,
  experience,
  digitalEnergy,
  digimonCount,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<PlayerProfileTab>('me')

  return (
    <section
      className="player-profile-screen game-screen-surface"
      aria-label={getTexts('GAME_PLAYER_PROFILE_LABEL')}
    >
      <PlayerProfileTabs activeTab={activeTab} onChange={setActiveTab} />
      {activeTab === 'me' ? (
        <div
          key={activeTab}
          className="player-profile-screen-content game-screen-tab-panel"
          role="tabpanel"
        >
          <PlayerProfileHeader name={name} />
          <PlayerProfileActivity
            experience={experience}
            digitalEnergy={digitalEnergy}
            digimonCount={digimonCount}
          />
        </div>
      ) : (
        <PlayerProfileFriends />
      )}
      <Button
        type="button"
        className="game-control-button game-back-button"
        aria-label={getTexts('GAME_CLOSE_MENU')}
        title={getTexts('GAME_CLOSE_MENU')}
        onClick={onClose}
      >
        <FaXmark aria-hidden="true" />
      </Button>
    </section>
  )
}
