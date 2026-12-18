import type { ReactNode } from 'react'

import { Button } from '../Button'

import './GameListItem.style.css'

type GameListItemProps = {
  children: ReactNode
  className?: string
  ariaLabel?: string
  onClick?: () => void
  disabled?: boolean
}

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
