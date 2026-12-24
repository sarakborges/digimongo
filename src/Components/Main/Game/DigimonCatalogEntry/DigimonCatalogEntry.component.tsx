import { Button } from '../../../../DesignSystem/Button'
import { GameListItem } from '../../../../DesignSystem/GameListItem'
import { DigimonArtwork } from '../DigimonArtwork'
import type { DigimonCatalogEntryProps } from './DigimonCatalogEntry.type'

import './DigimonCatalogEntry.style.css'

export function DigimonCatalogEntry({
  layout,
  artworkSrc,
  name,
  metadata,
  metadataPosition = 'below-name',
  variant = 'default',
  ariaLabel,
  onSelect
}: DigimonCatalogEntryProps) {
  if (layout === 'list') {
    return (
      <GameListItem ariaLabel={ariaLabel} onClick={onSelect}>
        <span className="game-list-item-leading">
          <DigimonArtwork
            src={artworkSrc}
            alt=""
            loading="lazy"
            draggable={false}
          />
        </span>
        <span className="game-list-item-copy">
          <strong className="game-list-item-title">{name}</strong>
          {metadata && (
            <span className="game-list-item-description">{metadata}</span>
          )}
        </span>
        <span
          className="game-list-item-trailing"
          data-catalog-chevron
          aria-hidden="true"
        >
          ›
        </span>
      </GameListItem>
    )
  }

  return (
    <Button
      type="button"
      variant="ghost"
      className="game-data-table-entry"
      data-catalog-variant={variant}
      data-layout="grid"
      aria-label={ariaLabel}
      onClick={onSelect}
    >
      {metadata && metadataPosition === 'above-artwork' && (
        <span className="game-data-table-entry-meta">{metadata}</span>
      )}
      <span className="game-data-table-entry-visual">
        <DigimonArtwork
          src={artworkSrc}
          alt=""
          loading="lazy"
          draggable={false}
        />
      </span>
      {metadata && metadataPosition === 'below-name' ? (
        <span className="game-data-table-entry-copy">
          <strong className="game-data-table-entry-title">{name}</strong>
          <span className="game-data-table-entry-meta">{metadata}</span>
        </span>
      ) : (
        <strong className="game-data-table-entry-title">{name}</strong>
      )}
    </Button>
  )
}
