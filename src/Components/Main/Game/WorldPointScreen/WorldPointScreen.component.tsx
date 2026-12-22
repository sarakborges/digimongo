import { type FC, type ReactNode, useState } from 'react'

import { GameScreenLayout } from '../GameScreenLayout'

import './WorldPointScreen.style.css'

type WorldPointScreenVariant = 'access-point' | 'dungeon'

type WorldPointScreenProps = {
  variant: WorldPointScreenVariant
  ariaLabel: string
  categoryLabel: string
  name: string
  imageUrl?: string
  children?: ReactNode
  closeButton?: ReactNode
  controlButtons?: ReactNode
  available?: boolean
}

export const WorldPointScreen: FC<WorldPointScreenProps> = ({
  variant,
  ariaLabel,
  categoryLabel,
  name,
  imageUrl,
  children,
  closeButton,
  controlButtons,
  available = true
}) => {
  const [failedImageUrl, setFailedImageUrl] = useState<string | null>(null)
  const imageVisible = Boolean(imageUrl) && failedImageUrl !== imageUrl
  const className = [
    'world-point-screen',
    `world-point-screen-${variant}`,
    variant === 'access-point' && !available
      ? 'world-point-screen-unavailable'
      : '',
    'game-screen-surface'
  ]
    .filter(Boolean)
    .join(' ')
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
    <GameScreenLayout
      className={className}
      aria-label={ariaLabel}
      closeButton={closeButton}
      controlButtons={controlButtons}
    >
      <div className="world-point-screen-content">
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
      {children}
    </GameScreenLayout>
  )
}
