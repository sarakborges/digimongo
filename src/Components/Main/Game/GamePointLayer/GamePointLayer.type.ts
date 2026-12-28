import type {
  AccessPointInteractionResult,
  PointOfInterest
} from '../../../../Types'

export type GamePointLayerProps = {
  pointOfInterest: PointOfInterest | null
  isCollectingReward: boolean
  dungeon: PointOfInterest | null
  onCollectReward: (
    idempotencyKey: string
  ) => Promise<AccessPointInteractionResult>
  onClosePointOfInterest: () => void
  onCloseDungeon: () => void
}
