import '@/Components/Main/Game/EmptyState/EmptyState.style.css'
import type { EmptyStateProps } from '@/Components/Main/Game/EmptyState/EmptyState.type'

export function EmptyState({
  title,
  description,
  state = 'empty',
  fullWidth = false
}: EmptyStateProps) {
  return (
    <div
      className="empty-state"
      data-state={state}
      data-width={fullWidth ? 'full' : undefined}
    >
      <span className="empty-state-title">{title}</span>
      {description && <p data-slot="description">{description}</p>}
    </div>
  )
}
