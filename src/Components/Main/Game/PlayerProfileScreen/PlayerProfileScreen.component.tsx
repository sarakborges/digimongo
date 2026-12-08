import { type FC, useState } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { FaUser, FaUsers, FaXmark } from 'react-icons/fa6'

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

  return (
    <section
      className="player-profile-screen"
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
          className="player-profile-screen-content"
          role="tabpanel"
        >
          <div className="player-profile-screen-identity">
            <div className="player-profile-button-control player-profile-screen-token">
              <span className="player-profile-button-avatar player-profile-screen-avatar">
                <FaUser aria-hidden="true" />
              </span>
              <span className="player-profile-button-level">
                {getTexts('GAME_PLAYER_LEVEL', {
                  '{{LEVEL}}': String(progress.level)
                })}
              </span>
            </div>
            <h1>{name}</h1>
          </div>

          <dl className="player-profile-screen-stats">
            <div>
              <dt>{getTexts('GAME_PLAYER_PROFILE_EXPERIENCE_VALUE_LABEL')}</dt>
              <dd>{numberFormatter.format(experience)}</dd>
            </div>
            <div>
              <dt>{getTexts('GAME_PLAYER_PROFILE_DIGITAL_ENERGY_LABEL')}</dt>
              <dd>{numberFormatter.format(digitalEnergy)}</dd>
            </div>
            <div>
              <dt>{getTexts('GAME_PLAYER_PROFILE_DIGIMONS_LABEL')}</dt>
              <dd>{numberFormatter.format(digimonCount)}</dd>
            </div>
          </dl>
        </div>
      ) : (
        <div
          key={activeTab}
          className="player-profile-screen-friends"
          role="tabpanel"
        >
          <FaUsers aria-hidden="true" />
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
