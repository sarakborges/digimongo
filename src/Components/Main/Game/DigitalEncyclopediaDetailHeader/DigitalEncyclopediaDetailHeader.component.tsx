import { getDigimonAttributePresentation } from '@/Helpers/Digimon'

import { SpeciesIdentity } from '@/Components/molecules/SpeciesIdentity'
import '@/Components/Main/Game/DigitalEncyclopediaDetailHeader/DigitalEncyclopediaDetailHeader.style.css'
import type { DigitalEncyclopediaDetailHeaderProps } from '@/Components/Main/Game/DigitalEncyclopediaDetailHeader/DigitalEncyclopediaDetailHeader.type'

export function DigitalEncyclopediaDetailHeader({
  species
}: DigitalEncyclopediaDetailHeaderProps) {
  const { attribute, attributeImage } = getDigimonAttributePresentation(
    species.attribute
  )

  return (
    <header className="digital-encyclopedia-screen-detail-header">
      <SpeciesIdentity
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
