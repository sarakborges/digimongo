import type { DigimonSpecies } from '../../../../Types'
import { DigimonDetailsHero } from '../DigimonDetailsHero'

import { getDigimonAttributePresentation } from '../../../../Helpers/Digimon'
import { getTexts } from '../../../../Helpers/Language'

import './DigitalEncyclopediaDetailHeader.style.css'

type DigitalEncyclopediaDetailHeaderProps = {
  species: DigimonSpecies
}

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
      <div className="digital-encyclopedia-screen-detail-meta">
        <span>
          {getTexts('GAME_ENCYCLOPEDIA_JAPANESE_NAME_LABEL')}:{' '}
          {species.japaneseName}
        </span>
        <span>
          {getTexts('GAME_ENCYCLOPEDIA_SPECIES_ID_LABEL')}: {species.id}
        </span>
      </div>
    </header>
  )
}
