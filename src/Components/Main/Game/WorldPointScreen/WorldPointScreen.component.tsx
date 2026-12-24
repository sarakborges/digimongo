import type { FC, ReactNode } from 'react'

import { GameScreenLayout } from '../GameScreenLayout'
import { WorldPointScreenHeader } from '../WorldPointScreenHeader'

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
  controls?: ReactNode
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
  controls,
  available = true
}) => {
  return (
    <GameScreenLayout
      data-screen="world-point"
      data-variant={variant}
      data-unavailable={!available ? 'true' : undefined}
      aria-label={ariaLabel}
      closeButton={closeButton}
      controls={controls}
    >
      <WorldPointScreenHeader
        variant={variant}
        categoryLabel={categoryLabel}
        name={name}
        imageUrl={imageUrl}
      />
      {children}
    </GameScreenLayout>
  )
}
