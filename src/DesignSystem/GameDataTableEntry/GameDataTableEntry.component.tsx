import { Button } from '@/DesignSystem/Button'
import '@/DesignSystem/GameDataTableEntry/GameDataTableEntry.style.css'
import type { GameDataTableEntryProps } from '@/DesignSystem/GameDataTableEntry/GameDataTableEntry.type'
import '@/DesignSystem/GameDataTableEntry/GameDataTableEntryVariants.style.css'

export function GameDataTableEntry({
  visual,
  title,
  meta,
  ariaLabel,
  onClick,
  metaPosition = 'after-title',
  artworkEffect = 'none',
  artwork,
  variant
}: GameDataTableEntryProps) {
  const metaElement =
    meta === undefined || meta === null ? null : (
      <span className="game-data-table-entry-meta">{meta}</span>
    )
  const content = (
    <>
      {metaPosition === 'before-artwork' && metaElement}
      {artwork ? (
        <img
          className="game-data-table-entry-artwork"
          src={artwork}
          alt=""
          aria-hidden="true"
          draggable={false}
        />
      ) : (
        <span className="game-data-table-entry-visual">{visual}</span>
      )}
      <span className="game-data-table-entry-copy">
        <strong className="game-data-table-entry-title">{title}</strong>
        {metaPosition === 'after-title' && metaElement}
      </span>
    </>
  )

  if (!onClick) {
    return (
      <article className="game-data-table-entry" data-variant={variant}>
        {content}
      </article>
    )
  }

  return (
    <Button
      type="button"
      variant="ghost"
      data-control="game-data-table-entry"
      aria-label={ariaLabel}
      onClick={onClick}
      data-meta-position={metaPosition}
      data-artwork-effect={artworkEffect}
      data-variant={variant}
    >
      {content}
    </Button>
  )
}
