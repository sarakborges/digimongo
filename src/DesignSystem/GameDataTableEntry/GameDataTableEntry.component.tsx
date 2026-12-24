import { Button } from '../Button'
import type { GameDataTableEntryProps } from './GameDataTableEntry.type'

import './GameDataTableEntry.style.css'

export function GameDataTableEntry({
  visual,
  title,
  meta,
  ariaLabel,
  onClick,
  metaPosition = 'after-title',
  artworkEffect = 'none'
}: GameDataTableEntryProps) {
  const metaElement =
    meta === undefined || meta === null ? null : (
      <span className="game-data-table-entry-meta">{meta}</span>
    )

  return (
    <Button
      type="button"
      variant="ghost"
      className="game-data-table-entry"
      aria-label={ariaLabel}
      onClick={onClick}
      data-meta-position={metaPosition}
      data-artwork-effect={artworkEffect}
    >
      {metaPosition === 'before-artwork' && metaElement}
      <span className="game-data-table-entry-visual">{visual}</span>
      <span className="game-data-table-entry-copy">
        <strong className="game-data-table-entry-title">{title}</strong>
        {metaPosition === 'after-title' && metaElement}
      </span>
    </Button>
  )
}
