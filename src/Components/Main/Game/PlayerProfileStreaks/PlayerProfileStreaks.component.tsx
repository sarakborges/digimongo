import type { PlayerDailyStreaks } from '../../../../Types'
import { FaCircle } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './PlayerProfileStreaks.style.css'

type PlayerProfileStreaksProps = {
  dailyStreaks: PlayerDailyStreaks
}

export function PlayerProfileStreaks({
  dailyStreaks
}: PlayerProfileStreaksProps) {
  const streaks = [
    {
      label: getTexts('GAME_PLAYER_PROFILE_CAPTURE_STREAK'),
      days: dailyStreaks.captures.days
    },
    {
      label: getTexts('GAME_PLAYER_PROFILE_ACCESS_POINT_STREAK'),
      days: dailyStreaks.accessPoints.days
    }
  ]

  return (
    <section
      className="player-profile-streaks"
      aria-label={getTexts('GAME_PLAYER_PROFILE_STREAKS_TITLE')}
    >
      {streaks.map(({ label, days }) => (
        <div className="player-profile-streak" key={label}>
          <h3>
            <span>{getTexts('GAME_PLAYER_PROFILE_STREAK_WEEKLY')}</span>
            <span>{label}</span>
          </h3>
          <div
            className="player-profile-streak-spheres"
            role="img"
            aria-label={getTexts('GAME_PLAYER_PROFILE_STREAK_DAYS', {
              '{{COUNT}}': String(days)
            })}
          >
            {Array.from({ length: 7 }, (_, index) => (
              <FaCircle
                key={index}
                className={
                  index < Math.min(days, 7)
                    ? 'player-profile-streak-sphere-active'
                    : 'player-profile-streak-sphere-inactive'
                }
                aria-hidden="true"
              />
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
