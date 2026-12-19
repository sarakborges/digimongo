import type { DigimonSpecies } from '../../../../Types'
import { DigimonDetailsAttacks } from '../DigimonDetailsAttacks'
import { DigitalEncyclopediaDetailFacts } from '../DigitalEncyclopediaDetailFacts'
import { DigitalEncyclopediaDetailHeader } from '../DigitalEncyclopediaDetailHeader'
import { GameScreenScrollArea } from '../GameScreenScrollArea'

import { getDigimonAttacks } from '../../../../Helpers/Digimon'

import './DigitalEncyclopediaDetail.style.css'

type DigitalEncyclopediaDetailProps = {
  species: DigimonSpecies
}

export function DigitalEncyclopediaDetail({
  species
}: DigitalEncyclopediaDetailProps) {
  const attacks = getDigimonAttacks(species.attackIds).map((attack) => ({
    label: attack.id,
    attack
  }))

  return (
    <div className="digital-encyclopedia-screen-detail">
      <GameScreenScrollArea
        className="digital-encyclopedia-screen-detail-content"
        gutter="wide"
      >
        <DigitalEncyclopediaDetailHeader species={species} />
        <DigitalEncyclopediaDetailFacts species={species} />
        <DigimonDetailsAttacks attacks={attacks} />
      </GameScreenScrollArea>
    </div>
  )
}
