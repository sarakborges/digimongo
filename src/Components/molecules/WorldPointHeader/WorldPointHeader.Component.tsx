import { useState } from 'react'

import '@/Components/molecules/WorldPointHeader/WorldPointHeader.Style.css'
import type { WorldPointHeaderProps } from '@/Components/molecules/WorldPointHeader/WorldPointHeader.Type'

export function WorldPointHeader({
  accent,
  name,
  imageUrl
}: WorldPointHeaderProps) {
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
