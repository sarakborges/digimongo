import { getTextLocale, getTexts } from '@/Helpers/Language'

import { ProgressBar } from '@/DesignSystem/ProgressBar/Index'
import { getPlayerExperienceProgress } from '@/Helpers/Progression/getPlayerExperienceProgress.helper'

import '@/Components/molecules/ProfileLevelProgress/ProfileLevelProgress.Style.css'
import type { ProfileLevelProgressProps } from '@/Components/molecules/ProfileLevelProgress/ProfileLevelProgress.Type'

export function ProfileLevelProgress({
  experience,
  showProgress = true
}: ProfileLevelProgressProps) {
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
          <ProgressBar
            className="player-profile-screen-experience"
            label={getTexts('GAME_PLAYER_EXPERIENCE_LABEL')}
            value={progress.currentLevelXp}
            max={Math.max(progress.nextLevelXp, 1)}
            progress={progress.progress}
          />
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
