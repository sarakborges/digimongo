import { DigimonSpeciesIdentity } from '@/Components/Main/Game/DigimonSpeciesIdentity'
import type { DigitalEncyclopediaDetailHeaderProps } from '@/Components/Main/Game/DigitalEncyclopediaDetailHeader/DigitalEncyclopediaDetailHeader.type'

import { getDigimonAttributePresentation } from '@/Helpers/Digimon'

import '@/Components/Main/Game/DigitalEncyclopediaDetailHeader/DigitalEncyclopediaDetailHeader.style.css'

export function DigitalEncyclopediaDetailHeader({
  species
}: DigitalEncyclopediaDetailHeaderProps) {
  const { attribute, attributeImage } = getDigimonAttributePresentation(
    species.attribute
  )

  return (
    <header className="digital-encyclopedia-screen-detail-header">
      <DigimonSpeciesIdentity
        displayName={species.name}
        speciesImage={species.image}
        speciesName={species.name}
        attribute={attribute}
        attributeImage={attributeImage}
        fields={species.fields}
      />
    </header>
  )
}
