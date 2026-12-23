import type { DigimonSpecies } from '../../../../Types'
import { DigimonDetailsAttacks } from '../DigimonDetailsAttacks'
import { DigimonDetailsScrollArea } from '../DigimonDetailsScrollArea'
import { DigimonEvolutionCard } from '../DigimonEvolutionCard'
import { DigitalEncyclopediaDetailFacts } from '../DigitalEncyclopediaDetailFacts'
import { DigitalEncyclopediaDetailHeader } from '../DigitalEncyclopediaDetailHeader'
import { DigitalEncyclopediaReferenceAttacks } from '../DigitalEncyclopediaReferenceAttacks'
import { GameScreenContentPanel } from '../GameScreenContentPanel'

import { getDigimonAttacks } from '../../../../Helpers/Digimon'

import './DigitalEncyclopediaDetail.style.css'

type DigitalEncyclopediaDetailProps = {
  species: DigimonSpecies
  onSelectSpecies: (speciesId: string) => void
}

export function DigitalEncyclopediaDetail({
  species,
  onSelectSpecies
}: DigitalEncyclopediaDetailProps) {
  const attacks = getDigimonAttacks(species.attackIds).map((attack) => ({
    label: attack.id,
    attack
  }))

  return (
    <GameScreenContentPanel>
      <DigimonDetailsScrollArea>
        <DigitalEncyclopediaDetailHeader species={species} />
        <DigitalEncyclopediaDetailFacts species={species} />
        <DigimonEvolutionCard
          species={species}
          title="POSSIBLE EVOLUTIONS"
          onSelectSpecies={onSelectSpecies}
        />
        {species.referenceAttacks?.length ? (
          <DigitalEncyclopediaReferenceAttacks
            attacks={species.referenceAttacks}
          />
        ) : (
          <DigimonDetailsAttacks attacks={attacks} />
        )}
      </DigimonDetailsScrollArea>
    </GameScreenContentPanel>
  )
}
