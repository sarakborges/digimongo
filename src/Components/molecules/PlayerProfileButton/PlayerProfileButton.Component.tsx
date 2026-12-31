import type { FC } from 'react'

import { FaUser } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'
import { getPlayerExperienceProgress } from '@/Helpers/Progression/getPlayerExperienceProgress.helper'
import { usePlayerProfile } from '@/Helpers/Systems/Profile'

import { Button } from '@/DesignSystem/Button'

import '@/Components/molecules/PlayerProfileButton/PlayerProfileButton.Style.css'
import type { PlayerProfileButtonProps } from '@/Components/molecules/PlayerProfileButton/PlayerProfileButton.Type'

export const PlayerProfileButton: FC<PlayerProfileButtonProps> = ({
  onClick
}) => {
  const { profile } = usePlayerProfile()
  const progress = getPlayerExperienceProgress(profile?.experience ?? 0)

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
        <div
          className="player-profile-button-progress"
          role="progressbar"
          aria-label={getTexts('GAME_PLAYER_EXPERIENCE_LABEL')}
          aria-valuemin={0}
          aria-valuemax={progress.nextLevelXp || 1}
          aria-valuenow={progress.currentLevelXp}
        >
          <span
            data-slot="progress-fill"
            style={{ transform: `scaleX(${progress.progress})` }}
          />
        </div>
        <span className="player-profile-button-name">
          {profile?.name ?? ''}
        </span>
      </Button>
    </section>
  )
}
