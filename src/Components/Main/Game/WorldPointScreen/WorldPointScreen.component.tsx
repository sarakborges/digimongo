import type { FC } from 'react'

import { GameScreenContentPanel } from '@/Components/Main/Game/GameScreenContentPanel'
import { GameScreenLayout } from '@/Components/Main/Game/GameScreenLayout'
import { GameScreenScrollArea } from '@/Components/Main/Game/GameScreenScrollArea'
import { WorldPointScreenHeader } from '@/Components/Main/Game/WorldPointScreenHeader'
import type { WorldPointScreenProps } from '@/Components/Main/Game/WorldPointScreen/WorldPointScreen.type'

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
  const accent = variant === 'dungeon' ? 'yellow' : available ? 'blue' : 'lilac'

  return (
    <GameScreenLayout
      layer="overlay"
      insets="world-point"
      alignItems="center"
      enterAnimation="slide-up"
      controlsPadding={
        variant === 'access-point' ? 'action-safe-area' : undefined
      }
      aria-label={ariaLabel}
      closeButton={closeButton}
      controls={controls}
      controlsAlignment="center"
    >
      <GameScreenContentPanel>
        <GameScreenScrollArea>
          <WorldPointScreenHeader
            variant={variant}
            accent={accent}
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
