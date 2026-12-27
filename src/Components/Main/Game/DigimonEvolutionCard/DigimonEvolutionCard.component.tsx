import { useState } from 'react'

import type { DigimonPattern } from '@/Types'
import { DigimonEvolutionModal } from '@/Components/Main/Game/DigimonEvolutionModal'
import { DigimonEvolutionTarget } from '@/Components/Main/Game/DigimonEvolutionTarget'
import type { DigimonEvolutionCardProps } from '@/Components/Main/Game/DigimonEvolutionCard/DigimonEvolutionCard.type'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.constants'

import { getDigimonEvolutionPatterns } from '@/Helpers/DigimonEvolution'
import { getTexts } from '@/Helpers/Language'

import '@/Components/Main/Game/DigimonEvolutionCard/DigimonEvolutionCard.style.css'

export function DigimonEvolutionCard({
  species,
  resources,
  title,
  onSelectSpecies,
  onEvolve
}: DigimonEvolutionCardProps) {
  const patterns = getDigimonEvolutionPatterns(species)
  const [selectedPattern, setSelectedPattern] = useState<DigimonPattern | null>(
    null
  )

  if (!patterns.length) return null

  return (
    <>
      <section
        className="digimon-evolution-card"
        aria-label={title ?? getTexts('DIGIMON_EVOLUTION_TITLE')}
      >
        {title && <h2 className="digimon-evolution-card-title">{title}</h2>}
        <div className="digimon-evolution-card-targets">
          {patterns.map((pattern) => {
            const target = DIGIMON_SPECIES[pattern.targetSpeciesId]
            if (!target) return null

            const canEvolve = Boolean(onEvolve && resources)
            return (
              <DigimonEvolutionTarget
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
      {selectedPattern && resources && onEvolve && (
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
