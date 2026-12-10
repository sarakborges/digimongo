import type { DigimonSpecies } from '../../../../Types'
import { DigimonArtwork } from '../DigimonArtwork'
import { DigimonDetailsClassification } from '../DigimonDetailsClassification'

import { getDigimonAttributePresentation } from '../../../../Helpers/Digimon'
import { getTexts } from '../../../../Helpers/Language'

import '../DigimonDetailsHero/DigimonDetailsHero.style.css'
import '../DigimonDetailsHero/DigimonDetailsHeroIdentity.style.css'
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
    <header className="digimon-details-screen-hero digital-encyclopedia-screen-detail-header">
      <div className="digimon-details-screen-visual">
        <DigimonArtwork
          src={species.image}
          alt={species.name}
          draggable={false}
        />
      </div>
      <div className="digimon-details-screen-name-row">
        <h1 className="digimon-details-screen-name">
          <span className="digimon-details-screen-name-label">
            {species.name}
          </span>
        </h1>
      </div>
      <p className="digital-encyclopedia-screen-detail-attribute">
        {getTexts('GAME_DETAILS_ATTRIBUTE_LABEL')}: {attribute}
      </p>
      <DigimonDetailsClassification
        attribute={attribute}
        attributeImage={attributeImage}
        fields={species.fields}
      />
      <p className="digital-encyclopedia-screen-detail-meta">
        {species.japaneseName}
      </p>
      <span className="digital-encyclopedia-screen-detail-meta">
        {getTexts('GAME_ENCYCLOPEDIA_SPECIES_ID_LABEL')}: {species.id}
      </span>
    </header>
  )
}
