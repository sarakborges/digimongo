import { Button } from '../Button'
import type { GameListItemProps } from './GameListItem.type'

import './GameListItem.style.css'
import './GameListItemVariants.style.css'

export function GameListItem({
  leading,
  leadingVariant,
  title,
  description,
  status,
  trailing,
  ariaLabel,
  onClick,
  disabled = false,
  variant
}: GameListItemProps) {
  const content = (
    <>
      {leading != null && (
        <span data-slot="leading" data-variant={leadingVariant}>
          {leading}
        </span>
      )}
      <span data-slot="copy">
        <strong data-slot="title">{title}</strong>
        {description != null && (
          <span data-slot="description">{description}</span>
        )}
        {status}
      </span>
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
