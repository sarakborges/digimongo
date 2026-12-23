import type { DigimonSpecies } from '../../../../Types'
import { DigimonDetailsAttacks } from '../DigimonDetailsAttacks'
import { DigimonDetailsScrollArea } from '../DigimonDetailsScrollArea'
import { DigimonEvolutionCard } from '../DigimonEvolutionCard'
import { DigitalEncyclopediaDetailFacts } from '../DigitalEncyclopediaDetailFacts'
import { DigitalEncyclopediaDetailHeader } from '../DigitalEncyclopediaDetailHeader'
import { DigitalEncyclopediaReferenceAttacks } from '../DigitalEncyclopediaReferenceAttacks'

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
      <DigimonDetailsScrollArea>
        <DigitalEncyclopediaDetailHeader species={species} />
        <DigitalEncyclopediaDetailFacts species={species} />
        <DigimonEvolutionCard species={species} />
        {species.referenceAttacks?.length ? (
          <DigitalEncyclopediaReferenceAttacks
            attacks={species.referenceAttacks}
          />
        ) : (
          <DigimonDetailsAttacks attacks={attacks} />
        )}
      </DigimonDetailsScrollArea>
    </div>
  )
}
