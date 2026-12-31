import type { FC } from 'react'

import { getTexts } from '@/Helpers/Language'

import { GameScreenContentPanel } from '@/Components/Main/Game/GameScreenContentPanel'
import { GameScreenLayout } from '@/Components/Main/Game/GameScreenLayout'
import { GameScreenScrollArea } from '@/Components/Main/Game/GameScreenScrollArea'
import '@/Components/Main/Game/WorldPointScreen/WorldPointScreen.style.css'
import type { WorldPointScreenProps } from '@/Components/Main/Game/WorldPointScreen/WorldPointScreen.type'
import { WorldPointScreenHeader } from '@/Components/Main/Game/WorldPointScreenHeader'

export const WorldPointScreen: FC<WorldPointScreenProps> = ({
  variant,
  point,
  children,
  closeButton,
  controls
}) => {
  const accent =
    variant === 'dungeon' ? 'yellow' : point.available ? 'blue' : 'lilac'
  const ariaLabel = getTexts(
    variant === 'dungeon'
      ? 'GAME_DUNGEON_SCREEN_LABEL'
      : 'GAME_POI_SCREEN_LABEL',
    { '{{NAME}}': point.name }
  )

  return (
    <GameScreenLayout
      data-layer="overlay"
      data-world-point-screen
      data-enter-animation="slide-up"
      aria-label={ariaLabel}
      closeButton={closeButton}
      controls={controls}
    >
      <GameScreenContentPanel>
        <GameScreenScrollArea>
          <WorldPointScreenHeader
            accent={accent}
            name={point.name}
            imageUrl={point.imageUrl}
          />
          {children}
        </GameScreenScrollArea>
      </GameScreenContentPanel>
    </GameScreenLayout>
  )
}
