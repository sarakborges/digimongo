import type { EvolutionTargetProps } from './EvolutionTarget.Type'

import { getDigimonAttributePresentation } from '@/Helpers/Digimon/Index'
import { getTexts } from '@/Helpers/Language/Index'

import { Button } from '@/DesignSystem/Button/Index'

import { DigimonArtwork } from '@/Components/Atoms/DigimonArtwork/Index'
import { DigimonClassification } from '@/Components/Molecules/DigimonClassification/Index'

import './EvolutionTarget.Style.css'

export function EvolutionTarget({ species, onSelect }: EvolutionTargetProps) {
  const { attribute, attributeImage } = getDigimonAttributePresentation(
    species.attribute
  )

  return (
    <Button
      variant="navy"
      type="button"
      onClick={onSelect}
      aria-label={species.name}
    >
      <span className="digimon-evolution-card-target-visual">
        <DigimonArtwork
          className="digimon-evolution-card-target-artwork"
          src={species.image}
          alt=""
          loading="lazy"
          draggable={false}
        />
      </span>
      <span className="digimon-evolution-card-target-info">
        <strong data-slot="name">{species.name}</strong>
        <DigimonClassification
          attribute={attribute}
          attributeImage={attributeImage}
          fields={species.fields ?? []}
        />
        <span className="button" data-slot="evolve-button">
          {getTexts('DIGIMON_EVOLUTION_BUTTON')}
        </span>
      </span>
    </Button>
  )
}
