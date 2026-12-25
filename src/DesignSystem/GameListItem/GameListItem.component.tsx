import { Button } from '../Button'
import type { GameListItemProps } from './GameListItem.type'

import '../SharedStyles/ContainedMedia.style.css'
import './GameListItem.style.css'
import './GameListItemVariants.style.css'

export function GameListItem({
  children,
  ariaLabel,
  onClick,
  disabled = false,
  variant
}: GameListItemProps) {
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
          {children}
        </Button>
      ) : (
        <div className="game-list-item-control">{children}</div>
      )}
    </div>
  )
}
