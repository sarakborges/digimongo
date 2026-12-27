import type { GameSurfaceCardProps } from '@/Components/Main/Game/GameSurfaceCard/GameSurfaceCard.type'

import '@/Components/Main/Game/GameSurfaceCard/GameSurfaceCard.style.css'

export function GameSurfaceCard({
  children,
  variant,
  ...attributes
}: GameSurfaceCardProps) {
  return (
    <div {...attributes} className="game-surface-card" data-variant={variant}>
      {children}
    </div>
  )
}
