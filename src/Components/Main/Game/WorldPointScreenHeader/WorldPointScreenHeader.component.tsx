import { useState } from 'react'

import './WorldPointScreenHeader.style.css'

type WorldPointScreenHeaderProps = {
  variant: 'access-point' | 'dungeon'
  categoryLabel: string
  name: string
  imageUrl?: string
}

export function WorldPointScreenHeader({
  variant,
  categoryLabel,
  name,
  imageUrl
}: WorldPointScreenHeaderProps) {
  const [failedImageUrl, setFailedImageUrl] = useState<string | null>(null)
  const imageVisible = Boolean(imageUrl) && failedImageUrl !== imageUrl
  const category = <p className="world-point-screen-eyebrow">{categoryLabel}</p>
  const image = imageVisible && (
    <img
      className="world-point-screen-image"
      src={imageUrl}
      alt={name}
      loading="lazy"
      onError={() => setFailedImageUrl(imageUrl ?? null)}
    />
  )

  return (
    <div className="world-point-screen-header-content">
      {variant === 'access-point' ? (
        <div className="world-point-screen-hero">
          {category}
          {image}
        </div>
      ) : (
        image
      )}
      <header className="world-point-screen-header">
        {variant === 'dungeon' && category}
        <h1 className="world-point-screen-title">{name}</h1>
      </header>
    </div>
  )
}
