import { GameListItem } from '@/DesignSystem/GameListItem'
import { DigimonArtwork } from '@/Components/Main/Game/DigimonArtwork'
import type { DigimonListEntryProps } from '@/Components/Main/Game/DigimonListEntry/DigimonListEntry.type'

import '@/Components/Main/Game/DigimonListEntry/DigimonListEntry.style.css'

export function DigimonListEntry({
  image,
  name,
  description,
  ariaLabel,
  onClick
}: DigimonListEntryProps) {
  return (
    <GameListItem
      leading={
        <DigimonArtwork
          className="digimon-list-entry-artwork"
          src={image}
          alt=""
          loading="lazy"
          draggable={false}
        />
      }
      title={name}
      description={description}
      trailing={
        <span className="digimon-list-entry-arrow" aria-hidden="true">
          ›
        </span>
      }
      ariaLabel={ariaLabel}
      onClick={onClick}
    />
  )
}
