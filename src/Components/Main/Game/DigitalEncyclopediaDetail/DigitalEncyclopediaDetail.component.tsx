import { getDigimonAttacks } from '@/Helpers/Digimon'
import { getTexts } from '@/Helpers/Language'

import { DigimonAttacksSection } from '@/Components/organisms/DigimonAttacksSection'
import { DigimonEvolutionCard } from '@/Components/Main/Game/DigimonEvolutionCard'
import '@/Components/Main/Game/DigitalEncyclopediaDetail/DigitalEncyclopediaDetail.style.css'
import type { DigitalEncyclopediaDetailProps } from '@/Components/Main/Game/DigitalEncyclopediaDetail/DigitalEncyclopediaDetail.type'
import { DigitalEncyclopediaDetailFacts } from '@/Components/molecules/DigitalEncyclopediaDetailFacts'
import { EncyclopediaDetailHeader } from '@/Components/organisms/EncyclopediaDetailHeader'
import { DigitalEncyclopediaReferenceAttacks } from '@/Components/organisms/DigitalEncyclopediaReferenceAttacks'
import { ScrollArea } from '@/Components/atoms/ScrollArea'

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
    <ScrollArea>
      <div className="digital-encyclopedia-detail-content">
        <div className="digital-encyclopedia-detail-overview">
          <EncyclopediaDetailHeader species={species} />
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
            <DigimonAttacksSection attacks={attacks} />
          )}
        </div>
      </div>
    </ScrollArea>
  )
}
