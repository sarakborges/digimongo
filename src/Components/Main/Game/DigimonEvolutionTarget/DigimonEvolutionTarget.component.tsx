import { getDigimonAttributePresentation } from '@/Helpers/Digimon'
import { getTexts } from '@/Helpers/Language'

import { Button } from '@/DesignSystem/Button'

import { DigimonArtwork } from '@/Components/Main/Game/DigimonArtwork'
import { DigimonDetailsClassification } from '@/Components/Main/Game/DigimonDetailsClassification'
import '@/Components/Main/Game/DigimonEvolutionTarget/DigimonEvolutionTarget.style.css'
import type { DigimonEvolutionTargetProps } from '@/Components/Main/Game/DigimonEvolutionTarget/DigimonEvolutionTarget.type'

export function DigimonEvolutionTarget({
  species,
  onSelect
}: DigimonEvolutionTargetProps) {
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
        <DigimonDetailsClassification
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
