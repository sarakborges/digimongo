import { GameListItem } from '../../../../DesignSystem/GameListItem'
import { DigimonArtwork } from '../DigimonArtwork'
import type { DigimonListEntryProps } from './DigimonListEntry.type'

import './DigimonListEntry.style.css'

export function DigimonListEntry({
  image,
  name,
  description,
  ariaLabel,
  onClick
}: DigimonListEntryProps) {
  return (
    <GameListItem ariaLabel={ariaLabel} onClick={onClick}>
      <span className="game-list-item-leading">
        <DigimonArtwork
          className="digimon-list-entry-artwork"
          src={image}
          alt=""
          loading="lazy"
          draggable={false}
        />
      </span>
      <span className="game-list-item-copy">
        <strong className="game-list-item-title">{name}</strong>
        <span className="game-list-item-description">{description}</span>
      </span>
      <span className="digimon-list-entry-arrow" aria-hidden="true">
        ›
      </span>
    </GameListItem>
  )
}
