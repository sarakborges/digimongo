import type { FC } from 'react'

import type { PlayerProfileStatistics } from '../../../../Types'
import { PlayerProfileMetricsList } from '../PlayerProfileMetricsList'

import { getTextLocale, getTexts } from '../../../../Helpers/Language'
import { getPlayerExperienceProgress } from '../../../../Helpers/Progression/getPlayerExperienceProgress.helper'

import './PlayerProfileActivity.style.css'

type PlayerProfileActivityProps = {
  experience: number
  digitalEnergy: number
  codeFragments: number
  discoveredPatternsCount: number
  statistics: PlayerProfileStatistics
}

export const PlayerProfileActivity: FC<PlayerProfileActivityProps> = ({
  experience,
  digitalEnergy,
  codeFragments,
  discoveredPatternsCount,
  statistics
}) => {
  const progress = getPlayerExperienceProgress(experience)
  const numberFormatter = new Intl.NumberFormat(getTextLocale())

  return (
    <section className="player-profile-activity">
      <div className="player-profile-activity-level">
        <div className="player-profile-activity-level-heading">
          <span>{getTexts('GAME_PLAYER_PROFILE_LEVEL_LABEL')}</span>
          <strong>{progress.level}</strong>
        </div>
        <div
          className="player-profile-activity-experience"
          role="progressbar"
          aria-label={getTexts('GAME_PLAYER_EXPERIENCE_LABEL')}
          aria-valuemin={0}
          aria-valuemax={Math.max(progress.nextLevelXp, 1)}
          aria-valuenow={progress.currentLevelXp}
        >
          <span style={{ transform: `scaleX(${progress.progress})` }} />
        </div>
        <span className="player-profile-activity-experience-value">
          {progress.level >= 50
            ? getTexts('GAME_PLAYER_PROFILE_MAX_LEVEL')
            : `${numberFormatter.format(progress.currentLevelXp)} / ${numberFormatter.format(progress.nextLevelXp)} XP`}
        </span>
      </div>
      <div className="player-profile-activity-heading">
        <span aria-hidden="true" />
        <h2>{getTexts('GAME_PLAYER_PROFILE_TOTAL_ACTIVITIES')}</h2>
        <span aria-hidden="true" />
      </div>
      <PlayerProfileMetricsList
        digitalEnergy={digitalEnergy}
        codeFragments={codeFragments}
        discoveredPatternsCount={discoveredPatternsCount}
        experience={experience}
        statistics={statistics}
      />
    </section>
  )
}
