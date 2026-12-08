import { type FC, useState } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import {
  FaBolt,
  FaDragon,
  FaStar,
  FaUser,
  FaXmark
} from 'react-icons/fa6'

import { getTextLocale, getTexts } from '../../../../Helpers/Language'
import { getPlayerExperienceProgress } from '../../../../Helpers/Progression/getPlayerExperienceProgress.helper'

import './PlayerProfileScreen.style.css'

type PlayerProfileScreenProps = {
  name: string
  experience: number
  digitalEnergy: number
  digimonCount: number
  onClose: () => void
}

type PlayerProfileTab = 'me' | 'friends'

export const PlayerProfileScreen: FC<PlayerProfileScreenProps> = ({
  name,
  experience,
  digitalEnergy,
  digimonCount,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<PlayerProfileTab>('me')
  const progress = getPlayerExperienceProgress(experience)
  const numberFormatter = new Intl.NumberFormat(getTextLocale())
  const profileStats = [
    {
      icon: <FaBolt aria-hidden="true" />,
      label: getTexts('GAME_PLAYER_PROFILE_DIGITAL_ENERGY_LABEL'),
      value: numberFormatter.format(digitalEnergy)
    },
    {
      icon: <FaDragon aria-hidden="true" />,
      label: getTexts('GAME_PLAYER_PROFILE_DIGIMONS_LABEL'),
      value: numberFormatter.format(digimonCount)
    },
    {
      icon: <FaStar aria-hidden="true" />,
      label: getTexts('GAME_PLAYER_PROFILE_EXPERIENCE_VALUE_LABEL'),
      value: numberFormatter.format(experience)
    }
  ]

  return (
    <section
      className="player-profile-screen game-screen-surface"
      aria-label={getTexts('GAME_PLAYER_PROFILE_LABEL')}
    >
      <header className="player-profile-screen-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'me'}
          className={
            activeTab === 'me'
              ? 'player-profile-screen-tab player-profile-screen-tab-active'
              : 'player-profile-screen-tab'
          }
          onClick={() => setActiveTab('me')}
        >
          {getTexts('GAME_PLAYER_PROFILE_TAB_ME')}
        </button>
        <span
          className="player-profile-screen-tab-separator"
          aria-hidden="true"
        />
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'friends'}
          className={
            activeTab === 'friends'
              ? 'player-profile-screen-tab player-profile-screen-tab-active'
              : 'player-profile-screen-tab'
          }
          onClick={() => setActiveTab('friends')}
        >
          {getTexts('GAME_PLAYER_PROFILE_TAB_FRIENDS')}
        </button>
      </header>

      {activeTab === 'me' ? (
        <div
          key={activeTab}
          className="player-profile-screen-content game-screen-tab-panel"
          role="tabpanel"
        >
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

          <section className="player-profile-screen-activity">
            <div className="player-profile-screen-level">
              <div className="player-profile-screen-level-heading">
                <strong>{progress.level}</strong>
                <span>{getTexts('GAME_PLAYER_PROFILE_LEVEL_LABEL')}</span>
              </div>
              <div
                className="player-profile-screen-experience"
                role="progressbar"
                aria-label={getTexts('GAME_PLAYER_EXPERIENCE_LABEL')}
                aria-valuemin={0}
                aria-valuemax={Math.max(progress.nextLevelXp, 1)}
                aria-valuenow={progress.currentLevelXp}
              >
                <span style={{ transform: `scaleX(${progress.progress})` }} />
              </div>
              <span className="player-profile-screen-experience-value">
                {progress.level >= 50
                  ? getTexts('GAME_PLAYER_PROFILE_MAX_LEVEL')
                  : numberFormatter.format(progress.currentLevelXp) +
                    ' / ' +
                    numberFormatter.format(progress.nextLevelXp) +
                    ' XP'}
              </span>
            </div>

            <div className="player-profile-screen-activity-heading">
              <span aria-hidden="true" />
              <h2>{getTexts('GAME_PLAYER_PROFILE_TOTAL_ACTIVITIES')}</h2>
              <span aria-hidden="true" />
            </div>

            <dl className="player-profile-screen-stats">
              {profileStats.map((stat) => (
                <div key={stat.label}>
                  <dt>
                    <span className="player-profile-screen-stat-icon">
                      {stat.icon}
                    </span>
                    {stat.label}
                  </dt>
                  <dd>{stat.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      ) : (
        <div
          key={activeTab}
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
