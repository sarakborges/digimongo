import { useState } from 'react'

import type { WorldPointScreenHeaderProps } from '@/Components/Main/Game/WorldPointScreenHeader/WorldPointScreenHeader.type'

import '@/Components/Main/Game/WorldPointScreenHeader/WorldPointScreenHeader.style.css'

export function WorldPointScreenHeader({
  variant,
  accent,
  categoryLabel,
  name,
  imageUrl
}: WorldPointScreenHeaderProps) {
  const [failedImageUrl, setFailedImageUrl] = useState<string | null>(null)
  const imageVisible = Boolean(imageUrl) && failedImageUrl !== imageUrl
  const category = <p className="world-point-screen-eyebrow">{categoryLabel}</p>
  const imageFrame = (
    <div className="world-point-screen-image-frame">
      {imageVisible && (
        <img
          className="world-point-screen-image"
          src={imageUrl}
          alt={name}
          loading="lazy"
          onError={() => setFailedImageUrl(imageUrl ?? null)}
        />
      )}
    </div>
  )

  return (
    <div
      className="world-point-screen-header-content"
      data-variant={variant}
      data-accent={accent}
    >
      {variant === 'access-point' ? (
        <div className="world-point-screen-hero">
          {category}
          {imageFrame}
        </div>
      ) : (
        imageFrame
      )}
      <header className="world-point-screen-header">
        {variant === 'dungeon' && category}
        <h1 className="world-point-screen-title">{name}</h1>
      </header>
    </div>
  )
}
