import { Button } from '../../../../DesignSystem/Button'
import { GameProgressBar } from '../GameProgressBar'
import type { PlayerProfileButtonProps } from './PlayerProfileButton.type'
import { FaUser } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'
import { getPlayerExperienceProgress } from '../../../../Helpers/Progression/getPlayerExperienceProgress.helper'

import './PlayerProfileButton.style.css'

export function PlayerProfileButton({
  name,
  experience,
  onClick
}: PlayerProfileButtonProps) {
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
      <GameProgressBar
        value={progress.currentLevelXp}
        max={progress.nextLevelXp || 1}
        ariaLabel={getTexts('GAME_PLAYER_EXPERIENCE_LABEL')}
        variant="player-profile"
      />
      <span className="player-profile-button-name">{name}</span>
    </section>
  )
}
