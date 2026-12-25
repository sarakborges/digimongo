import type { FC } from 'react'

import { GameScreenContentPanel } from '../GameScreenContentPanel'
import { GameScreenLayout } from '../GameScreenLayout'
import { GameScreenScrollArea } from '../GameScreenScrollArea'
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
    controlsAlignment="center"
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
