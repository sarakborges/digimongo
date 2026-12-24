import type { FC, ReactNode } from 'react'

import { GameScreenContentPanel } from '../GameScreenContentPanel'
import { GameScreenLayout } from '../GameScreenLayout'
import { GameScreenScrollArea } from '../GameScreenScrollArea'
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

  return (
    <GameScreenLayout
      className={className}
      aria-label={ariaLabel}
      closeButton={closeButton}
      controls={controls}
    >
      <GameScreenContentPanel>
        <GameScreenScrollArea gutter="none">
          <WorldPointScreenHeader
            variant={variant}
            categoryLabel={categoryLabel}
            name={name}
            imageUrl={imageUrl}
          />
          {children}
        </GameScreenScrollArea>
      </GameScreenContentPanel>
    </GameScreenLayout>
  )
}
