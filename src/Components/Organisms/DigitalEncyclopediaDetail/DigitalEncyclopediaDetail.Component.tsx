import type { DigitalEncyclopediaDetailProps } from './DigitalEncyclopediaDetail.Type'
import { useDigitalEncyclopediaStore } from '@/Stores/DigitalEncyclopedia.Store'

import { getDigimonAttacks } from '@/Helpers/Digimon/Index'
import { getTexts } from '@/Helpers/Language/Index'

import { ScrollArea } from '@/Components/Atoms/ScrollArea/Index'
import { DigitalEncyclopediaDetailFacts } from '@/Components/Molecules/DigitalEncyclopediaDetailFacts/Index'
import { SpeciesIdentity } from '@/Components/Molecules/SpeciesIdentity/Index'
import { DigimonAttacksSection } from '@/Components/Organisms/DigimonAttacksSection/Index'
import { DigimonEvolutionCard } from '@/Components/Organisms/DigimonEvolutionCard/Index'

import './DigitalEncyclopediaDetail.Style.css'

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
