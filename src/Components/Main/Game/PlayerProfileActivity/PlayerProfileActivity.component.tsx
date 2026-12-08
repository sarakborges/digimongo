import { PlayerProfileLevelProgress } from '../PlayerProfileLevelProgress'
import { PlayerProfileStats } from '../PlayerProfileStats'

import './PlayerProfileActivity.style.css'

type PlayerProfileActivityProps = {
  experience: number
  digitalEnergy: number
  digimonCount: number
}

export function PlayerProfileActivity({
  experience,
  digitalEnergy,
  digimonCount
}: PlayerProfileActivityProps) {
  return (
    <section className="player-profile-screen-activity">
      <PlayerProfileLevelProgress experience={experience} />
      <PlayerProfileStats
        digitalEnergy={digitalEnergy}
        digimonCount={digimonCount}
        experience={experience}
      />
    </section>
  )
}
