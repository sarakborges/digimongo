import type { DigimonCollectionEmptyStateProps } from './DigimonCollectionEmptyState.type'

import './DigimonCollectionEmptyState.style.css'

export function DigimonCollectionEmptyState({
  title,
  description,
  noResults = false
}: DigimonCollectionEmptyStateProps) {
  return (
    <div
      className="digimon-collection-empty-state"
      data-state={noResults ? 'no-results' : 'empty'}
    >
      <span className="digimon-collection-empty-state-title">{title}</span>
      {description && <p>{description}</p>}
    </div>
  )
}
