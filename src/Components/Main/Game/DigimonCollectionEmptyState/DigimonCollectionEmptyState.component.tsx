import './DigimonCollectionEmptyState.style.css'

type DigimonCollectionEmptyStateProps = {
  title: string
  description?: string
  noResults?: boolean
}

export function DigimonCollectionEmptyState({
  title,
  description,
  noResults = false
}: DigimonCollectionEmptyStateProps) {
  return (
    <div
      className={[
        'digimon-collection-empty-state',
        noResults ? 'digimon-collection-empty-state-no-results' : ''
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span className="digimon-collection-empty-state-title">{title}</span>
      {description && <p>{description}</p>}
    </div>
  )
}
