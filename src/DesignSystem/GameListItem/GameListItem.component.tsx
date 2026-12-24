import { Button } from '../Button'
import type { GameListItemProps } from './GameListItem.type'

import './GameListItem.style.css'

export function GameListItem({
  children,
  className,
  ariaLabel,
  onClick,
  disabled = false
}: GameListItemProps) {
  return (
    <div
      className={['game-list-item', className].filter(Boolean).join(' ')}
      role="listitem"
    >
      {onClick ? (
        <Button
          type="button"
          variant="ghost"
          className="game-list-item-control"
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
