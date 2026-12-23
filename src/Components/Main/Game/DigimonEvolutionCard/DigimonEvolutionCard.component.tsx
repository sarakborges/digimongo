import { useState } from 'react'
import { FaDna } from 'react-icons/fa6'

import { Button } from '../../../../DesignSystem/Button'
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
      <section
        className="digimon-evolution-card"
        aria-label={getTexts('DIGIMON_EVOLUTION_TITLE')}
      >
        <div className="digimon-evolution-card-targets">
          {patterns.map((pattern) => {
            const target = DIGIMON_SPECIES[pattern.targetSpeciesId]
            if (!target) return null

            const { attribute, attributeImage } =
              getDigimonAttributePresentation(target.attribute)
            const evolveLabel = getTexts('DIGIMON_EVOLUTION_BUTTON')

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
                <div className="digimon-evolution-card-target-info">
                  <div className="digimon-evolution-card-target-name">
                    <strong>{target.name}</strong>
                    {onEvolve && resources && (
                      <Button
                        type="button"
                        size="control"
                        aria-label={evolveLabel}
                        title={evolveLabel}
                        onClick={() => setSelectedPattern(pattern)}
                      >
                        <FaDna aria-hidden="true" />
                      </Button>
                    )}
                  </div>
                  <DigimonDetailsClassification
                    attribute={attribute}
                    attributeImage={attributeImage}
                    fields={target.fields ?? []}
                  />
                </div>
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
