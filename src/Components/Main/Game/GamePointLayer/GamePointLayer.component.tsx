import type { FC } from 'react'

import { DungeonScreen } from '@/Components/Main/Game/DungeonScreen'
import { PointOfInterestScreen } from '@/Components/Main/Game/PointOfInterestScreen'
import type { GamePointLayerProps } from '@/Components/Main/Game/GamePointLayer/GamePointLayer.type'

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
