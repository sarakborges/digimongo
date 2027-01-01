import { useState } from 'react'

import type { DigimonEvolutionCardProps } from './DigimonEvolutionCard.Type'

import type { DigimonEvolutionResources, DigimonPattern } from '@/Types/Index'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.Constants'

import { getDigimonEvolutionPatterns } from '@/Helpers/DigimonEvolution/Index'
import { getTexts } from '@/Helpers/Language/Index'
import { usePlayerInventory } from '@/Helpers/Systems/Inventory/Index'
import { usePlayerProfile } from '@/Helpers/Systems/Profile/Index'

import { EvolutionTarget } from '@/Components/Molecules/EvolutionTarget/Index'
import { DigimonEvolutionModal } from '@/Components/Organisms/DigimonEvolutionModal/Index'

import './DigimonEvolutionCard.Style.css'

export function DigimonEvolutionCard({
  species,
  onSelectSpecies,
  onEvolve
}: DigimonEvolutionCardProps) {
  const { profile } = usePlayerProfile()
  const { items } = usePlayerInventory()
  const resources: DigimonEvolutionResources = {
    digitalEnergy: profile?.digitalEnergy ?? 0,
    speciesCodes: profile?.speciesCodes ?? {},
    fieldCodes: profile?.fieldCodes ?? {},
    attributeCodes: profile?.attributeCodes ?? {},
    items: Object.fromEntries(
      items.map(({ itemId, quantity }) => [itemId, quantity])
    )
  }
  const title = getTexts('DIGIMON_EVOLUTION_TITLE')
  const patterns = getDigimonEvolutionPatterns(species)
  const [selectedPattern, setSelectedPattern] = useState<DigimonPattern | null>(
    null
  )

  if (!patterns.length) return null

  return (
    <>
      <section className="digimon-evolution-card" aria-label={title}>
        <h2 className="digimon-evolution-card-title">{title}</h2>
        <div className="digimon-evolution-card-targets">
          {patterns.map((pattern) => {
            const target = DIGIMON_SPECIES[pattern.targetSpeciesId]
            if (!target) return null

            const canEvolve = Boolean(onEvolve)
            return (
              <EvolutionTarget
                key={pattern.id}
                species={target}
                onSelect={() => {
                  if (canEvolve) setSelectedPattern(pattern)
                  else onSelectSpecies?.(target.id)
                }}
              />
            )
          })}
        </div>
      </section>
      {selectedPattern && onEvolve && (
        <DigimonEvolutionModal
          key={selectedPattern.id}
          open
          pattern={selectedPattern}
          resources={resources}
          onClose={() => setSelectedPattern(null)}
          onConfirm={(composition) => onEvolve(selectedPattern.id, composition)}
        />
      )}
    </>
  )
}
