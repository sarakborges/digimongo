import type {
  AccessPointInteractionResult,
  PointOfInterest
} from '../../../../Types'

export type GamePointLayerProps = {
  pointOfInterest: PointOfInterest | null
  isCollectingReward: boolean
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
