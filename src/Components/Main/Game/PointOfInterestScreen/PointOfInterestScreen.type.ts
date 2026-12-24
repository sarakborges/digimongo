import type {
  AccessPointInteractionResult,
  PointOfInterest
} from '../../../../Types'

export type PointOfInterestScreenProps = {
  point: PointOfInterest
  showIntroduction: boolean
  onDismissIntroduction: () => void
  onCollectReward: (
    idempotencyKey: string
  ) => Promise<AccessPointInteractionResult>
  onClose: () => void
}
