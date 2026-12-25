import type { FC } from 'react'

import { GameScreenLayout } from '../GameScreenLayout'
import { WorldPointScreenHeader } from '../WorldPointScreenHeader'
import type { WorldPointScreenProps } from './WorldPointScreen.type'

import './WorldPointScreen.style.css'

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
}) => (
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
