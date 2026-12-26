import type { GameSurfaceCardProps } from './GameSurfaceCard.type'

import './GameSurfaceCard.style.css'

export function GameSurfaceCard({
  children,
  variant,
  ...attributes
}: GameSurfaceCardProps) {
  return (
    <div
      {...attributes}
      className="game-surface-card"
      data-variant={variant}
    >
      {children}
    </div>
  )
}
