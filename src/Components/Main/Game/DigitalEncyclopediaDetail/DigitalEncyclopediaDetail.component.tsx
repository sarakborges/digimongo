import { getDigimonAttacks } from '@/Helpers/Digimon'
import { getTexts } from '@/Helpers/Language'

import { DigimonDetailsAttacks } from '@/Components/Main/Game/DigimonDetailsAttacks'
import { DigimonEvolutionCard } from '@/Components/Main/Game/DigimonEvolutionCard'
import '@/Components/Main/Game/DigitalEncyclopediaDetail/DigitalEncyclopediaDetail.style.css'
import type { DigitalEncyclopediaDetailProps } from '@/Components/Main/Game/DigitalEncyclopediaDetail/DigitalEncyclopediaDetail.type'
import { DigitalEncyclopediaDetailFacts } from '@/Components/Main/Game/DigitalEncyclopediaDetailFacts'
import { DigitalEncyclopediaDetailHeader } from '@/Components/Main/Game/DigitalEncyclopediaDetailHeader'
import { DigitalEncyclopediaReferenceAttacks } from '@/Components/Main/Game/DigitalEncyclopediaReferenceAttacks'
import { GameScreenScrollArea } from '@/Components/Main/Game/GameScreenScrollArea'


export function DigitalEncyclopediaDetail({
  species,
  onSelectSpecies
}: DigitalEncyclopediaDetailProps) {
  const attacks = getDigimonAttacks(species.attackIds).map((attack) => ({
    label: getTexts(
      attack.type === 'fast' ? 'DIGIMON_ATTACK_FAST' : 'DIGIMON_ATTACK_CHARGED'
    ),
    attack
  }))

  return (
    <GameScreenScrollArea>
      <div className="digital-encyclopedia-detail-content">
        <div className="digital-encyclopedia-detail-overview">
          <DigitalEncyclopediaDetailHeader species={species} />
          <DigitalEncyclopediaDetailFacts species={species} />
        </div>
        <div className="digital-encyclopedia-detail-progression">
          <DigimonEvolutionCard
            species={species}
            onSelectSpecies={onSelectSpecies}
          />
          {species.referenceAttacks?.length ? (
            <DigitalEncyclopediaReferenceAttacks
              attacks={species.referenceAttacks}
            />
          ) : (
            <DigimonDetailsAttacks attacks={attacks} />
          )}
        </div>
      </div>
    </GameScreenScrollArea>
  )
}
