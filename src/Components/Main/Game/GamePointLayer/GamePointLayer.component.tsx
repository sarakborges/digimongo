import type { FC } from 'react'

import type { PointOfInterest } from '../../../../Types'

import { DungeonScreen } from '../DungeonScreen'
import { PointOfInterestScreen } from '../PointOfInterestScreen'

import './GamePointLayer.style.css'

type GamePointLayerProps = {
  pointOfInterest: PointOfInterest | null
  dungeon: PointOfInterest | null
  onCollectReward: () => void
  onClosePointOfInterest: () => void
  onCloseDungeon: () => void
}

export const GamePointLayer: FC<GamePointLayerProps> = ({
  pointOfInterest,
  dungeon,
  onCollectReward,
  onClosePointOfInterest,
  onCloseDungeon
}) => (
  <div className="game-point-layer">
    {pointOfInterest && (
      <PointOfInterestScreen
        point={pointOfInterest}
        onCollectReward={onCollectReward}
        onClose={onClosePointOfInterest}
      />
    )}

    {dungeon && <DungeonScreen point={dungeon} onClose={onCloseDungeon} />}
  </div>
)
