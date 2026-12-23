import { useState } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import type {
  DigimonEvolutionResources,
  DigimonEvolutionSelection,
  DigimonPattern,
  DigimonSpecies
} from '../../../../Types'
import { DigimonArtwork } from '../DigimonArtwork'
import { DigimonEvolutionModal } from '../DigimonEvolutionModal'

import { DIGIMON_SPECIES } from '../../../../Constants/Digimon.constants'
import { getDigimonEvolutionPatterns } from '../../../../Helpers/DigimonEvolution'
import { getTexts } from '../../../../Helpers/Language'

import './DigimonEvolutionCard.style.css'

type DigimonEvolutionCardProps = {
  species?: DigimonSpecies
  resources?: DigimonEvolutionResources
  onEvolve?: (
    patternId: string,
    composition: DigimonEvolutionSelection[]
  ) => Promise<boolean>
}

export function DigimonEvolutionCard({
  species,
  resources,
  onEvolve
}: DigimonEvolutionCardProps) {
  const patterns = getDigimonEvolutionPatterns(species)
  const [selectedPattern, setSelectedPattern] =
    useState<DigimonPattern | null>(null)

  if (!patterns.length) return null

  return (
    <>
      <section className="digimon-evolution-card game-card">
        <h2 className="game-ui-heading digimon-details-screen-card-title">
          {getTexts('DIGIMON_EVOLUTION_TITLE')}
        </h2>
        <div className="digimon-evolution-card-targets">
          {patterns.map((pattern) => {
            const target = DIGIMON_SPECIES[pattern.targetSpeciesId]
            if (!target) return null

            return (
              <div className="digimon-evolution-card-target" key={pattern.id}>
                <span className="digimon-evolution-card-target-visual">
                  <DigimonArtwork
                    src={target.image}
                    alt=""
                    loading="lazy"
                    draggable={false}
                  />
                </span>
                <strong>{target.name}</strong>
                {onEvolve && resources && (
                  <Button
                    type="button"
                    size="control"
                    onClick={() => setSelectedPattern(pattern)}
                  >
                    {getTexts('DIGIMON_EVOLUTION_BUTTON')}
                  </Button>
                )}
              </div>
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
          onConfirm={(composition) =>
            onEvolve(selectedPattern.id, composition)
          }
        />
      )}
    </>
  )
}
