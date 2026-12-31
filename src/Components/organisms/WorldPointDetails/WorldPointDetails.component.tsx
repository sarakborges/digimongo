import type { FC } from 'react'

import { getTexts } from '@/Helpers/Language'

import { ContentPanel } from '@/Components/molecules/ContentPanel'
import { ScreenLayout } from '@/Components/templates/ScreenLayout'
import { ScrollArea } from '@/Components/atoms/ScrollArea'
import '@/Components/organisms/WorldPointDetails/WorldPointDetails.style.css'
import type { WorldPointDetailsProps } from '@/Components/organisms/WorldPointDetails/WorldPointDetails.type'
import { WorldPointDetailsHeader } from '@/Components/organisms/WorldPointDetailsHeader'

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
          <WorldPointDetailsHeader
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
