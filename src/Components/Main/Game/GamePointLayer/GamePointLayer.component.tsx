import type { FC } from 'react'

import { usePlayerProfile } from '@/Helpers/Systems/Profile'

import { DungeonScreen } from '@/Components/Main/Game/DungeonScreen'
import type { GamePointLayerProps } from '@/Components/Main/Game/GamePointLayer/GamePointLayer.type'
import { PointOfInterestScreen } from '@/Components/Main/Game/PointOfInterestScreen'

export const GamePointLayer: FC<GamePointLayerProps> = ({
  pointOfInterest,
  isCollectingReward,
  dungeon,
  onCollectReward,
  onClosePointOfInterest,
  onCloseDungeon
}) => {
  const { profile, markPoiIntroductionSeen, markDungeonIntroductionSeen } =
    usePlayerProfile()
  const point = pointOfInterest
    ? {
        ...pointOfInterest,
        cooldownUntil: profile?.pointOfInterestCooldowns?.[pointOfInterest.id]
      }
    : null

  return (
    <>
      {point && (
        <PointOfInterestScreen
          point={point}
          isSaving={isCollectingReward}
          showIntroduction={!profile?.seenPages.includes('poi')}
          onDismissIntroduction={markPoiIntroductionSeen}
          onCollectReward={onCollectReward}
          onClose={onClosePointOfInterest}
        />
      )}
      {dungeon && (
        <DungeonScreen
          point={dungeon}
          showIntroduction={!profile?.seenPages.includes('dungeon')}
          onDismissIntroduction={markDungeonIntroductionSeen}
          onClose={onCloseDungeon}
        />
      )}
    </>
  )
}
