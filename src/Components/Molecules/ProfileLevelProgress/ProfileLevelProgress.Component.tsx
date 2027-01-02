import type { ProfileLevelProgressProps } from './ProfileLevelProgress.Type'

import { PLAYER_MAX_LEVEL } from '@/Constants/PlayerProgression.Constants'

import { getTextLocale, getTexts } from '@/Helpers/Language/Index'
import { getPlayerExperienceProgress } from '@/Helpers/Progression/GetPlayerExperienceProgress.Helper'

import { ProgressBar } from '@/DesignSystem/ProgressBar/Index'

import './ProfileLevelProgress.Style.css'

export function ProfileLevelProgress({
  experience,
  showProgress = true
}: ProfileLevelProgressProps) {
  const progress = getPlayerExperienceProgress(experience)
  const numberFormatter = new Intl.NumberFormat(getTextLocale())
  const isMaxLevel = progress.level >= PLAYER_MAX_LEVEL
  const experienceProgressLabel =
    isMaxLevel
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
            value={isMaxLevel ? 1 : progress.currentLevelXp}
            max={isMaxLevel ? 1 : Math.max(progress.nextLevelXp, 1)}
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
