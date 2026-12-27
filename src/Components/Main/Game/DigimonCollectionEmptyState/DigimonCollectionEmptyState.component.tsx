import type { DigimonCollectionEmptyStateProps } from '@/Components/Main/Game/DigimonCollectionEmptyState/DigimonCollectionEmptyState.type'

import '@/Components/Main/Game/DigimonCollectionEmptyState/DigimonCollectionEmptyState.style.css'

export function DigimonCollectionEmptyState({
  title,
  description,
  noResults = false,
  fullWidth = false
}: DigimonCollectionEmptyStateProps) {
  return (
    <div
      className="digimon-collection-empty-state"
      data-state={noResults ? 'no-results' : 'empty'}
      data-width={fullWidth ? 'full' : undefined}
    >
      <span className="digimon-collection-empty-state-title">{title}</span>
      {description && <p data-slot="description">{description}</p>}
    </div>
  )
}
