import type { FC } from 'react'

import type { PlayerProfileButtonProps } from './PlayerProfileButton.Type'
import { FaUser } from 'react-icons/fa6'

import { PLAYER_MAX_LEVEL } from '@/Constants/PlayerProgression.Constants'

import { getTexts } from '@/Helpers/Language/Index'
import { getPlayerExperienceProgress } from '@/Helpers/Progression/GetPlayerExperienceProgress.Helper'
import { usePlayerProfile } from '@/Helpers/Systems/Profile/Index'

import { Button } from '@/DesignSystem/Button/Index'
import { ProgressBar } from '@/DesignSystem/ProgressBar/Index'

import './PlayerProfileButton.Style.css'

export const PlayerProfileButton: FC<PlayerProfileButtonProps> = ({
  onClick
}) => {
  const { profile } = usePlayerProfile()
  const progress = getPlayerExperienceProgress(profile?.experience ?? 0)
  const isMaxLevel = progress.level >= PLAYER_MAX_LEVEL

  return (
    <section className="player-profile-button">
      <Button
        variant="ghost"
        type="button"
        aria-label={getTexts('GAME_PLAYER_PROFILE_LABEL')}
        title={getTexts('GAME_PLAYER_PROFILE_LABEL')}
        onClick={onClick}
      >
        <div className="player-profile-button-control">
          <FaUser aria-hidden="true" />
          <span className="player-profile-button-level">
            {getTexts('GAME_PLAYER_LEVEL', {
              '{{LEVEL}}': String(progress.level)
            })}
          </span>
        </div>
        <ProgressBar
          className="player-profile-button-progress"
          label={getTexts('GAME_PLAYER_EXPERIENCE_LABEL')}
          value={isMaxLevel ? 1 : progress.currentLevelXp}
          max={isMaxLevel ? 1 : Math.max(progress.nextLevelXp, 1)}
        />
        <span className="player-profile-button-name">
          {profile?.name ?? ''}
        </span>
      </Button>
    </section>
  )
}
