import type { EmptyStateProps } from './EmptyState.Type'

import './EmptyState.Style.css'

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
