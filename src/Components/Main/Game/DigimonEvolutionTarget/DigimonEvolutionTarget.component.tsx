import { DigimonArtwork } from '../DigimonArtwork'
import { DigimonDetailsClassification } from '../DigimonDetailsClassification'
import type { DigimonEvolutionTargetProps } from './DigimonEvolutionTarget.type'

import { getDigimonAttributePresentation } from '../../../../Helpers/Digimon'

import './DigimonEvolutionTarget.style.css'

export function DigimonEvolutionTarget({
  species,
  onSelect
}: DigimonEvolutionTargetProps) {
  const { attribute, attributeImage } = getDigimonAttributePresentation(
    species.attribute
  )

  return (
    <button
      className="digimon-evolution-card-target"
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
          alignment="start"
        />
      </span>
    </button>
  )
}
