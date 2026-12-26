import { DigimonDetailsAttacks } from '../DigimonDetailsAttacks'
import { DigimonEvolutionCard } from '../DigimonEvolutionCard'
import { DigitalEncyclopediaDetailFacts } from '../DigitalEncyclopediaDetailFacts'
import { DigitalEncyclopediaDetailHeader } from '../DigitalEncyclopediaDetailHeader'
import { DigitalEncyclopediaReferenceAttacks } from '../DigitalEncyclopediaReferenceAttacks'
import { GameScreenScrollArea } from '../GameScreenScrollArea'
import type { DigitalEncyclopediaDetailProps } from './DigitalEncyclopediaDetail.type'

import { getDigimonAttacks } from '../../../../Helpers/Digimon'

export function DigitalEncyclopediaDetail({
  species,
  onSelectSpecies
}: DigitalEncyclopediaDetailProps) {
  const attacks = getDigimonAttacks(species.attackIds).map((attack) => ({
    label: attack.id,
    attack
  }))

  return (
    <GameScreenScrollArea gutter="medium">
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
    </GameScreenScrollArea>
  )
}
