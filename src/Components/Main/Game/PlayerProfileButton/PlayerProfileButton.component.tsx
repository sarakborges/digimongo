import type { FC } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { FaUser } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'
import { getPlayerExperienceProgress } from '../../../../Helpers/Progression/getPlayerExperienceProgress.helper'

import './PlayerProfileButton.style.css'

type PlayerProfileButtonProps = {
  name: string
  experience: number
  onClick: () => void
}

export const PlayerProfileButton: FC<PlayerProfileButtonProps> = ({
  name,
  experience,
  onClick
}) => {
  const progress = getPlayerExperienceProgress(experience)

  return (
    <section
      className="player-profile-button"
      aria-label={getTexts('GAME_PLAYER_PROFILE_LABEL')}
    >
      <div className="player-profile-button-control">
        <Button
          size="control"
          className="player-profile-button-avatar"
          type="button"
          aria-label={getTexts('GAME_PLAYER_PROFILE_LABEL')}
          title={getTexts('GAME_PLAYER_PROFILE_LABEL')}
          onClick={onClick}
        >
          <FaUser aria-hidden="true" />
        </Button>
        <span className="player-profile-button-level">
          {getTexts('GAME_PLAYER_LEVEL', {
            '{{LEVEL}}': String(progress.level)
          })}
        </span>
      </div>
      <div
        className="player-profile-button-progress"
        role="progressbar"
        aria-label={getTexts('GAME_PLAYER_EXPERIENCE_LABEL')}
        aria-valuemin={0}
        aria-valuemax={progress.nextLevelXp || 1}
        aria-valuenow={progress.currentLevelXp}
      >
        <span style={{ transform: `scaleX(${progress.progress})` }} />
      </div>
      <span className="player-profile-button-name">{name}</span>
    </section>
  )
}
