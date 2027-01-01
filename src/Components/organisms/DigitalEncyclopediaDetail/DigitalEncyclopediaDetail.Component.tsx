import { useDigitalEncyclopediaStore } from '@/stores/digitalEncyclopedia.store'

import { getDigimonAttacks } from '@/Helpers/Digimon'
import { getTexts } from '@/Helpers/Language'

import { DigimonAttacksSection } from '@/Components/organisms/DigimonAttacksSection'
import { DigimonEvolutionCard } from '@/Components/organisms/DigimonEvolutionCard'
import '@/Components/organisms/DigitalEncyclopediaDetail/DigitalEncyclopediaDetail.Style.css'
import type { DigitalEncyclopediaDetailProps } from '@/Components/organisms/DigitalEncyclopediaDetail/DigitalEncyclopediaDetail.Type'
import { DigitalEncyclopediaDetailFacts } from '@/Components/molecules/DigitalEncyclopediaDetailFacts/Index'
import { SpeciesIdentity } from '@/Components/molecules/SpeciesIdentity'
import { ScrollArea } from '@/Components/atoms/ScrollArea/Index'

export function DigitalEncyclopediaDetail({
  species
}: DigitalEncyclopediaDetailProps) {
  const selectSpecies = useDigitalEncyclopediaStore(
    (state) => state.selectSpecies
  )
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
          <header className="digital-encyclopedia-screen-detail-header">
            <SpeciesIdentity displayName={species.name} species={species} />
          </header>
          <DigitalEncyclopediaDetailFacts species={species} />
        </div>
        <div className="digital-encyclopedia-detail-progression">
          <DigimonEvolutionCard
            species={species}
            onSelectSpecies={selectSpecies}
          />
          {species.referenceAttacks?.length ? (
            <DigimonAttacksSection
              variant="reference"
              attacks={species.referenceAttacks}
            />
          ) : (
            <DigimonAttacksSection variant="equipped" attacks={attacks} />
          )}
        </div>
      </div>
    </ScrollArea>
  )
}
