import { type FC, useState } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import type { PlayerProfileStatistics } from '../../../../Types'
import { PlayerProfileActivity } from '../PlayerProfileActivity'
import { PlayerProfileIdentity } from '../PlayerProfileIdentity'
import { PlayerProfileTabs } from '../PlayerProfileTabs'
import { FaXmark } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './PlayerProfileScreen.style.css'

type PlayerProfileScreenProps = {
  name: string
  experience: number
  digitalEnergy: number
  codeFragments: number
  discoveredPatternsCount: number
  statistics: PlayerProfileStatistics
  onClose: () => void
}

export const PlayerProfileScreen: FC<PlayerProfileScreenProps> = ({
  name,
  experience,
  digitalEnergy,
  codeFragments,
  discoveredPatternsCount,
  statistics,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'me' | 'friends'>('me')

  return (
    <section
      className="player-profile-screen game-screen-surface"
      aria-label={getTexts('GAME_PLAYER_PROFILE_LABEL')}
    >
      <PlayerProfileTabs activeTab={activeTab} onChange={setActiveTab} />
      {activeTab === 'me' ? (
        <div
          className="player-profile-screen-content game-screen-tab-panel"
          role="tabpanel"
        >
          <PlayerProfileIdentity name={name} />
          <PlayerProfileActivity
            experience={experience}
            digitalEnergy={digitalEnergy}
            codeFragments={codeFragments}
            discoveredPatternsCount={discoveredPatternsCount}
            statistics={statistics}
          />
        </div>
      ) : (
        <div
          className="player-profile-screen-friends game-screen-tab-panel"
          role="tabpanel"
        >
          <p>{getTexts('GAME_PLAYER_PROFILE_FRIENDS_EMPTY')}</p>
        </div>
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
