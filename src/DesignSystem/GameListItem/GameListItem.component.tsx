import { Button } from '@/DesignSystem/Button'
import '@/DesignSystem/GameListItem/GameListItem.style.css'
import type { GameListItemProps } from '@/DesignSystem/GameListItem/GameListItem.type'
import '@/DesignSystem/GameListItem/GameListItemVariants.style.css'

export function GameListItem({
  leading,
  leadingArtwork,
  title,
  description,
  status,
  trailing,
  ariaLabel,
  onClick,
  disabled = false,
  variant
}: GameListItemProps) {
  const itemContent = (
    <>
      <strong data-slot="title">{title}</strong>
      {description != null && (
        <span data-slot="description">{description}</span>
      )}
      {status}
    </>
  )
  const content = (
    <>
      {leadingArtwork ? (
        <img
          className="game-list-item-artwork"
          src={leadingArtwork}
          alt=""
          aria-hidden="true"
          draggable={false}
        />
      ) : (
        leading != null && <span data-slot="leading">{leading}</span>
      )}
      {variant === 'training-resource' ? (
        itemContent
      ) : (
        <span data-slot="copy">{itemContent}</span>
      )}
      {trailing != null && <span data-slot="trailing">{trailing}</span>}
    </>
  )

  return (
    <div className="game-list-item" data-variant={variant} role="listitem">
      {onClick ? (
        <Button
          type="button"
          variant="ghost"
          data-control="game-list-item-control"
          aria-label={ariaLabel}
          disabled={disabled}
          onClick={onClick}
        >
          {content}
        </Button>
      ) : (
        <div data-slot="control">{content}</div>
      )}
    </div>
  )
}
