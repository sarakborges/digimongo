import type { FC } from 'react'

import type { WorldPointDetailsProps } from './WorldPointDetails.Type'

import { getTexts } from '@/Helpers/Language/Index'

import { ScrollArea } from '@/Components/Atoms/ScrollArea/Index'
import { ContentPanel } from '@/Components/Molecules/ContentPanel/Index'
import { WorldPointHeader } from '@/Components/Molecules/WorldPointHeader/Index'
import { ScreenLayout } from '@/Components/Templates/ScreenLayout/Index'

import './WorldPointDetails.Style.css'

export const WorldPointDetails: FC<WorldPointDetailsProps> = ({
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
    <ScreenLayout
      data-layer="overlay"
      data-world-point-details
      data-enter-animation="slide-up"
      aria-label={ariaLabel}
      closeButton={closeButton}
      controls={controls}
    >
      <ContentPanel>
        <ScrollArea>
          <WorldPointHeader
            accent={accent}
            name={point.name}
            imageUrl={point.imageUrl}
          />
          {children}
        </ScrollArea>
      </ContentPanel>
    </ScreenLayout>
  )
}
