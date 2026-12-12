import type { FC } from 'react'

import type {
  PlayerDailyStreaks,
  PlayerProfileStatistics
} from '../../../../Types'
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
  dailyStreaks: PlayerDailyStreaks
}

export const PlayerProfileActivity: FC<PlayerProfileActivityProps> = ({
  experience,
  digitalEnergy,
  codeFragments,
  discoveredPatternsCount,
  statistics,
  dailyStreaks
}) => {
  const progress = getPlayerExperienceProgress(experience)
  const numberFormatter = new Intl.NumberFormat(getTextLocale())
  const currentExperience = numberFormatter.format(progress.currentLevelXp)
  const nextExperience = numberFormatter.format(progress.nextLevelXp)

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
      <dl className="player-profile-activity-resources">
        <div>
          <dt>{getTexts('GAME_PLAYER_PROFILE_DIGITAL_ENERGY_LABEL')}</dt>
          <dd>{numberFormatter.format(digitalEnergy)}</dd>
        </div>
        <div>
          <dt>{getTexts('GAME_PLAYER_PROFILE_CODE_FRAGMENTS_LABEL')}</dt>
          <dd>{numberFormatter.format(codeFragments)}</dd>
        </div>
      </dl>
      <dl className="player-profile-activity-streaks">
        <div>
          <dt>{getTexts('GAME_PLAYER_PROFILE_CAPTURE_STREAK')}</dt>
          <dd>
            {getTexts('GAME_PLAYER_PROFILE_STREAK_DAYS', {
              '{{COUNT}}': numberFormatter.format(dailyStreaks.captures.days)
            })}
          </dd>
        </div>
        <div>
          <dt>{getTexts('GAME_PLAYER_PROFILE_ACCESS_POINT_STREAK')}</dt>
          <dd>
            {getTexts('GAME_PLAYER_PROFILE_STREAK_DAYS', {
              '{{COUNT}}': numberFormatter.format(dailyStreaks.accessPoints.days)
            })}
          </dd>
        </div>
      </dl>
      <PlayerProfileMetricsList
        discoveredPatternsCount={discoveredPatternsCount}
        experience={experience}
        statistics={statistics}
      />
    </section>
  )
}
