import type { PlayerProfileLevelProgressProps } from '@/Components/Main/Game/PlayerProfileLevelProgress/PlayerProfileLevelProgress.type'

import { getTextLocale, getTexts } from '@/Helpers/Language'
import { getPlayerExperienceProgress } from '@/Helpers/Progression/getPlayerExperienceProgress.helper'

import '@/Components/Main/Game/PlayerProfileLevelProgress/PlayerProfileLevelProgress.style.css'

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
        <span data-slot="level-label">
          {getTexts('GAME_PLAYER_PROFILE_LEVEL_LABEL')}
        </span>
        <strong data-slot="level-value">{progress.level}</strong>
      </div>
      {showProgress && (
        <>
          <div
            className="player-profile-screen-experience"
            role="progressbar"
            aria-label={getTexts('GAME_PLAYER_EXPERIENCE_LABEL')}
            aria-valuemin={0}
            aria-valuemax={Math.max(progress.nextLevelXp, 1)}
            aria-valuenow={progress.currentLevelXp}
          >
            <span
              data-slot="progress-fill"
              style={{ transform: `scaleX(${progress.progress})` }}
            />
          </div>
          <span
            className="player-profile-screen-experience-value"
            data-slot="experience-value"
          >
            {experienceProgressLabel}
          </span>
        </>
      )}
    </div>
  )
}
