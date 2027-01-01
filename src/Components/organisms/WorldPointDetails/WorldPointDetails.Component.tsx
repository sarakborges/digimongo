import type { FC } from 'react'

import { getTexts } from '@/Helpers/Language'

import { ContentPanel } from '@/Components/molecules/ContentPanel/Index'
import { ScreenLayout } from '@/Components/templates/ScreenLayout/Index'
import { ScrollArea } from '@/Components/atoms/ScrollArea/Index'
import '@/Components/organisms/WorldPointDetails/WorldPointDetails.Style.css'
import type { WorldPointDetailsProps } from '@/Components/organisms/WorldPointDetails/WorldPointDetails.Type'
import { WorldPointHeader } from '@/Components/molecules/WorldPointHeader/Index'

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
