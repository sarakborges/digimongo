import type { FC } from 'react'

import type {
  AccessPointInteractionResult,
  PointOfInterest
} from '../../../../Types'
import { DungeonScreen } from '../DungeonScreen'
import { PointOfInterestScreen } from '../PointOfInterestScreen'

import './GamePointLayer.style.css'

type GamePointLayerProps = {
  pointOfInterest: PointOfInterest | null
  dungeon: PointOfInterest | null
  showPoiIntroduction: boolean
  showDungeonIntroduction: boolean
  onCollectReward: (
    idempotencyKey: string
  ) => Promise<AccessPointInteractionResult>
  onToast: (message: string) => void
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
  onToast,
  onDismissPoiIntroduction,
  onDismissDungeonIntroduction,
  onClosePointOfInterest,
  onCloseDungeon
}) => (
  <div className="game-point-layer">
    {pointOfInterest && (
      <PointOfInterestScreen
        point={pointOfInterest}
        showIntroduction={showPoiIntroduction}
        onDismissIntroduction={onDismissPoiIntroduction}
        onCollectReward={onCollectReward}
        onToast={onToast}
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
  </div>
)
