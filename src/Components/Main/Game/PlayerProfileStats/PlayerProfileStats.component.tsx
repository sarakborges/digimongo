import { FaBolt, FaDragon, FaStar } from 'react-icons/fa6'

import { getTextLocale, getTexts } from '../../../../Helpers/Language'

import './PlayerProfileStats.style.css'

type PlayerProfileStatsProps = {
  digitalEnergy: number
  digimonCount: number
  experience: number
}

export function PlayerProfileStats({
  digitalEnergy,
  digimonCount,
  experience
}: PlayerProfileStatsProps) {
  const numberFormatter = new Intl.NumberFormat(getTextLocale())
  const stats = [
    {
      icon: <FaBolt aria-hidden="true" />,
      label: getTexts('GAME_PLAYER_PROFILE_DIGITAL_ENERGY_LABEL'),
      value: numberFormatter.format(digitalEnergy)
    },
    {
      icon: <FaDragon aria-hidden="true" />,
      label: getTexts('GAME_PLAYER_PROFILE_DIGIMONS_LABEL'),
      value: numberFormatter.format(digimonCount)
    },
    {
      icon: <FaStar aria-hidden="true" />,
      label: getTexts('GAME_PLAYER_PROFILE_EXPERIENCE_VALUE_LABEL'),
      value: numberFormatter.format(experience)
    }
  ]

  return (
    <>
      <div className="player-profile-screen-activity-heading">
        <span aria-hidden="true" />
        <h2>{getTexts('GAME_PLAYER_PROFILE_TOTAL_ACTIVITIES')}</h2>
        <span aria-hidden="true" />
      </div>
      <dl className="player-profile-screen-stats">
        {stats.map((stat) => (
          <div key={stat.label}>
            <dt>
              <span className="player-profile-screen-stat-icon">
                {stat.icon}
              </span>
              {stat.label}
            </dt>
            <dd>{stat.value}</dd>
          </div>
        ))}
      </dl>
    </>
  )
}
