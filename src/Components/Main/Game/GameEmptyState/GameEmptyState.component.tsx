import type { GameEmptyStateProps } from '@/Components/Main/Game/GameEmptyState/GameEmptyState.type'
import '@/Components/Main/Game/GameEmptyState/GameEmptyState.style.css'

export function GameEmptyState({
  title,
  description,
  state = 'empty',
  fullWidth = false
}: GameEmptyStateProps) {
  return (
    <div
      className="game-empty-state"
      data-state={state}
      data-width={fullWidth ? 'full' : undefined}
    >
      <span className="game-empty-state-title">{title}</span>
      {description && <p data-slot="description">{description}</p>}
    </div>
  )
}
