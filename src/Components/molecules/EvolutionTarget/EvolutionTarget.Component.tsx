import { getDigimonAttributePresentation } from '@/Helpers/Digimon'
import { getTexts } from '@/Helpers/Language'

import { Button } from '@/DesignSystem/Button'

import { DigimonArtwork } from '@/Components/atoms/DigimonArtwork/Index'
import { DigimonClassification } from '@/Components/molecules/DigimonClassification/Index'
import '@/Components/molecules/EvolutionTarget/EvolutionTarget.Style.css'
import type { EvolutionTargetProps } from '@/Components/molecules/EvolutionTarget/EvolutionTarget.Type'

export function EvolutionTarget({
  species,
  onSelect
}: EvolutionTargetProps) {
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
