import { GameProgressBar } from '../GameProgressBar'
import type { PlayerProfileLevelProgressProps } from './PlayerProfileLevelProgress.type'

import { getTextLocale, getTexts } from '../../../../Helpers/Language'
import { getPlayerExperienceProgress } from '../../../../Helpers/Progression/getPlayerExperienceProgress.helper'

import './PlayerProfileLevelProgress.style.css'

export function PlayerProfileLevelProgress({
  experience,
  showProgress = true
}: PlayerProfileLevelProgressProps) {
  const progress = getPlayerExperienceProgress(experience)
  const numberFormatter = new Intl.NumberFormat(getTextLocale())
  const experienceProgressLabel =
    progress.level >= 50
      ? getTexts('GAME_PLAYER_PROFILE_MAX_LEVEL')
      : getTexts('GAME_PLAYER_PROFILE_EXPERIENCE_PROGRESS_VALUE', {
          '{{CURRENT}}': numberFormatter.format(progress.currentLevelXp),
          '{{NEXT}}': numberFormatter.format(progress.nextLevelXp)
        })

  return (
    <div className="player-profile-screen-level">
      <div className="player-profile-screen-level-heading">
        <span>{getTexts('GAME_PLAYER_PROFILE_LEVEL_LABEL')}</span>
        <strong>{progress.level}</strong>
      </div>
      {showProgress && (
        <>
          <GameProgressBar
            value={progress.currentLevelXp}
            max={progress.nextLevelXp}
            ariaLabel={getTexts('GAME_PLAYER_EXPERIENCE_LABEL')}
            variant="profile-level"
          />
          <span className="player-profile-screen-experience-value">
            {experienceProgressLabel}
          </span>
        </>
      )}
    </div>
  )
}
