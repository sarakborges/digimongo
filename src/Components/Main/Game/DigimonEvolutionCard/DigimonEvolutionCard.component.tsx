import { useState } from 'react'

import type {
  DigimonEvolutionResources,
  DigimonEvolutionSelection,
  DigimonPattern,
  DigimonSpecies
} from '../../../../Types'
import { DigimonArtwork } from '../DigimonArtwork'
import { DigimonDetailsClassification } from '../DigimonDetailsClassification'
import { DigimonEvolutionModal } from '../DigimonEvolutionModal'

import { DIGIMON_SPECIES } from '../../../../Constants/Digimon.constants'
import { getDigimonAttributePresentation } from '../../../../Helpers/Digimon'
import { getDigimonEvolutionPatterns } from '../../../../Helpers/DigimonEvolution'
import { getTexts } from '../../../../Helpers/Language'

import './DigimonEvolutionCard.style.css'

type DigimonEvolutionCardProps = {
  species?: DigimonSpecies
  resources?: DigimonEvolutionResources
  title?: string
  onSelectSpecies?: (speciesId: string) => void
  onEvolve?: (
    patternId: string,
    composition: DigimonEvolutionSelection[]
  ) => Promise<boolean>
}

export function DigimonEvolutionCard({
  species,
  resources,
  title,
  onSelectSpecies,
  onEvolve
}: DigimonEvolutionCardProps) {
  const patterns = getDigimonEvolutionPatterns(species)
  const [selectedPattern, setSelectedPattern] =
    useState<DigimonPattern | null>(null)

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

            const { attribute, attributeImage } =
              getDigimonAttributePresentation(target.attribute)
            const canEvolve = Boolean(onEvolve && resources)
            const handleClick = () => {
              if (canEvolve) setSelectedPattern(pattern)
              else onSelectSpecies?.(target.id)
            }

            return (
              <button
                className="digimon-evolution-card-target"
                key={pattern.id}
                type="button"
                onClick={handleClick}
                aria-label={target.name}
              >
                <span className="digimon-evolution-card-target-visual">
                  <DigimonArtwork
                    src={target.image}
                    alt=""
                    loading="lazy"
                    draggable={false}
                  />
                </span>
                <span className="digimon-evolution-card-target-info">
                  <strong>{target.name}</strong>
                  <DigimonDetailsClassification
                    attribute={attribute}
                    attributeImage={attributeImage}
                    fields={target.fields ?? []}
                  />
                </span>
              </button>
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
