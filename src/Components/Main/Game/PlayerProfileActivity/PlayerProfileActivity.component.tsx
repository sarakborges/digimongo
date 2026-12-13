import type { FC } from 'react'

import type {
  PlayerDailyStreaks,
  PlayerProfileStatistics
} from '../../../../Types'
import { PlayerProfileLevelProgress } from '../PlayerProfileLevelProgress'
import { PlayerProfileMetricsList } from '../PlayerProfileMetricsList'
import { PlayerProfileStreaks } from '../PlayerProfileStreaks'

import { getTextLocale, getTexts } from '../../../../Helpers/Language'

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
  const numberFormatter = new Intl.NumberFormat(getTextLocale())

  return (
    <section className="player-profile-activity">
      <PlayerProfileLevelProgress experience={experience} />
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
      <PlayerProfileStreaks dailyStreaks={dailyStreaks} />
      <PlayerProfileMetricsList
        codeFragments={codeFragments}
        digitalEnergy={digitalEnergy}
        discoveredPatternsCount={discoveredPatternsCount}
        experience={experience}
        statistics={statistics}
      />
    </section>
  )
}
