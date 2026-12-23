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
      <h2 className="game-ui-heading">{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}
