import type { FC } from 'react'

import type {
  AccessPointInteractionResult,
  PointOfInterest
} from '../../../../Types'
import { DungeonScreen } from '../DungeonScreen'
import { PointOfInterestScreen } from '../PointOfInterestScreen'

type GamePointLayerProps = {
  pointOfInterest: PointOfInterest | null
  dungeon: PointOfInterest | null
  showPoiIntroduction: boolean
  showDungeonIntroduction: boolean
  onCollectReward: (
    idempotencyKey: string
  ) => Promise<AccessPointInteractionResult>
  onDismissPoiIntroduction: () => void
  onDismissDungeonIntroduction: () => void
  onClosePointOfInterest: () => void
  onCloseDungeon: () => void
}

export const GamePointLayer: FC<GamePointLayerProps> = ({
  pointOfInterest,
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
