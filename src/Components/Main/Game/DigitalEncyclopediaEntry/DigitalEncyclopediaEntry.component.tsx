import { GameListItem } from '../../../../DesignSystem/GameListItem'
import type { DigimonSpecies } from '../../../../Types'
import { DigimonArtwork } from '../DigimonArtwork'

import './DigitalEncyclopediaEntry.style.css'

type DigitalEncyclopediaEntryProps = {
  species: DigimonSpecies
  onSelect: (speciesId: string) => void
}

export function DigitalEncyclopediaEntry({
  species,
  onSelect
}: DigitalEncyclopediaEntryProps) {
  return (
    <GameListItem ariaLabel={species.name} onClick={() => onSelect(species.id)}>
      <span className="game-list-item-leading">
        <DigimonArtwork
          src={species.image}
          alt=""
          loading="lazy"
          draggable={false}
        />
      </span>
      <span className="game-list-item-copy">
        <strong className="game-list-item-title">{species.name}</strong>
        <span className="game-list-item-description">{species.stage}</span>
      </span>
      <span
        className="game-list-item-trailing digital-encyclopedia-screen-entry-arrow"
        aria-hidden="true"
      >
        ›
      </span>
    </GameListItem>
  )
}
