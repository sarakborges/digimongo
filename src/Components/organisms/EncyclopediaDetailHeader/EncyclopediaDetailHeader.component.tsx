import { getDigimonAttributePresentation } from '@/Helpers/Digimon'

import { SpeciesIdentity } from '@/Components/molecules/SpeciesIdentity'
import '@/Components/organisms/EncyclopediaDetailHeader/EncyclopediaDetailHeader.style.css'
import type { EncyclopediaDetailHeaderProps } from '@/Components/organisms/EncyclopediaDetailHeader/EncyclopediaDetailHeader.type'

export function EncyclopediaDetailHeader({
  species
}: EncyclopediaDetailHeaderProps) {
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
