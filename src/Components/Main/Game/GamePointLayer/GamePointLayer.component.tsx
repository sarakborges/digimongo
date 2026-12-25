import type { FC } from 'react'

import { DungeonScreen } from '../DungeonScreen'
import { PointOfInterestScreen } from '../PointOfInterestScreen'
import type { GamePointLayerProps } from './GamePointLayer.type'

export const GamePointLayer: FC<GamePointLayerProps> = ({
  pointOfInterest,
  isCollectingReward,
  dungeon,
  showPoiIntroduction,
  showDungeonIntroduction,
  onCollectReward,
  onDismissPoiIntroduction,
  onDismissDungeonIntroduction,
  onClosePointOfInterest,
  onCloseDungeon
}) => (
  <>
    {pointOfInterest && (
      <PointOfInterestScreen
        point={pointOfInterest}
        isSaving={isCollectingReward}
        showIntroduction={showPoiIntroduction}
        onDismissIntroduction={onDismissPoiIntroduction}
        onCollectReward={onCollectReward}
        onClose={onClosePointOfInterest}
      />
    )}
    {dungeon && (
      <DungeonScreen
        point={dungeon}
        showIntroduction={showDungeonIntroduction}
        onDismissIntroduction={onDismissDungeonIntroduction}
        onClose={onCloseDungeon}
      />
    )}
  </>
)
