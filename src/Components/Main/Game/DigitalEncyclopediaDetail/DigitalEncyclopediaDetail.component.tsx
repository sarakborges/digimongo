import type { DigimonSpecies } from '../../../../Types'
import { DigitalEncyclopediaAttackList } from '../DigitalEncyclopediaAttackList'
import { DigitalEncyclopediaDetailFacts } from '../DigitalEncyclopediaDetailFacts'
import { DigitalEncyclopediaDetailHeader } from '../DigitalEncyclopediaDetailHeader'

import { getDigimonAttacks } from '../../../../Helpers/Digimon'

import './DigitalEncyclopediaDetail.style.css'

type DigitalEncyclopediaDetailProps = {
  species: DigimonSpecies
}

export function DigitalEncyclopediaDetail({
  species
}: DigitalEncyclopediaDetailProps) {
  return (
    <div className="digital-encyclopedia-screen-detail">
      <div className="digimon-details-screen-scroll digital-encyclopedia-screen-detail-content">
        <DigitalEncyclopediaDetailHeader species={species} />
        <DigitalEncyclopediaDetailFacts species={species} />
        <DigitalEncyclopediaAttackList
          attacks={getDigimonAttacks(species.attackIds)}
        />
      </div>
    </div>
  )
}
