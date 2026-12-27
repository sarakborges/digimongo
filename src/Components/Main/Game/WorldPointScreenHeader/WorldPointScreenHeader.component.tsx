import { useState } from 'react'

import '@/Components/Main/Game/WorldPointScreenHeader/WorldPointScreenHeader.style.css'
import type { WorldPointScreenHeaderProps } from '@/Components/Main/Game/WorldPointScreenHeader/WorldPointScreenHeader.type'

export function WorldPointScreenHeader({
  accent,
  name,
  imageUrl
}: WorldPointScreenHeaderProps) {
  const [failedImageUrl, setFailedImageUrl] = useState<string | null>(null)
  const imageVisible = Boolean(imageUrl) && failedImageUrl !== imageUrl

  return (
    <div className="world-point-screen-header-content" data-accent={accent}>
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
      <header className="world-point-screen-header">
        <h1 className="world-point-screen-title">{name}</h1>
      </header>
    </div>
  )
}
