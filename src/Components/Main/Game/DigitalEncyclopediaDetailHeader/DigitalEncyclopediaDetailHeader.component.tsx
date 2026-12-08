import type { DigimonSpecies } from '../../../../Types'
import { DigimonArtwork } from '../DigimonArtwork'

import { getTexts } from '../../../../Helpers/Language'

type DigitalEncyclopediaDetailHeaderProps = {
  species: DigimonSpecies
}

export function DigitalEncyclopediaDetailHeader({
  species
}: DigitalEncyclopediaDetailHeaderProps) {
  return (
    <header className="digital-encyclopedia-screen-detail-header">
      <div className="digital-encyclopedia-screen-detail-artwork">
        <DigimonArtwork
          src={species.image}
          alt={species.name}
          draggable={false}
        />
      </div>
      <h1 className="digital-encyclopedia-screen-detail-name">
        {species.name}
      </h1>
      <p className="digital-encyclopedia-screen-detail-japanese">
        <span>{getTexts('GAME_ENCYCLOPEDIA_JAPANESE_NAME_LABEL')}</span>
        {species.japaneseName}
      </p>
      <span className="digital-encyclopedia-screen-detail-id">
        {getTexts('GAME_ENCYCLOPEDIA_SPECIES_ID_LABEL')}: {species.id}
      </span>
    </header>
  )
}
