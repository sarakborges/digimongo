import { DigimonDetailsHero } from '../DigimonDetailsHero'
import type { DigitalEncyclopediaDetailHeaderProps } from './DigitalEncyclopediaDetailHeader.type'

import { getDigimonAttributePresentation } from '../../../../Helpers/Digimon'

import './DigitalEncyclopediaDetailHeader.style.css'

export function DigitalEncyclopediaDetailHeader({
  species
}: DigitalEncyclopediaDetailHeaderProps) {
  const { attribute, attributeImage } = getDigimonAttributePresentation(
    species.attribute
  )

  return (
    <header className="digital-encyclopedia-screen-detail-header">
      <DigimonDetailsHero
        displayName={species.name}
        cp={null}
        levelProgress={0}
        speciesImage={species.image}
        speciesName={species.name}
        attribute={attribute}
        attributeImage={attributeImage}
        fields={species.fields}
        showProgress={false}
      />
    </header>
  )
}
