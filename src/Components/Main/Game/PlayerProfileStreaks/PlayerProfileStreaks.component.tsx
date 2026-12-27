import { FaCircle } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'

import '@/Components/Main/Game/PlayerProfileStreaks/PlayerProfileStreaks.style.css'
import type { PlayerProfileStreaksProps } from '@/Components/Main/Game/PlayerProfileStreaks/PlayerProfileStreaks.type'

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
      <h2 data-slot="title">{getTexts('GAME_PLAYER_PROFILE_STREAKS_TITLE')}</h2>
      {streaks.map(({ label, days }) => (
        <div className="player-profile-streak" key={label}>
          <h3 data-slot="label">{label}</h3>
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
                data-slot="day-indicator"
                data-state={index < Math.min(days, 7) ? 'active' : 'inactive'}
                aria-hidden="true"
              />
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
