import type {
  AccessPointInteractionResult,
  PointOfInterest
} from '../../../../Types'

export type PointOfInterestScreenProps = {
  point: PointOfInterest
  isSaving: boolean
  showIntroduction: boolean
  onDismissIntroduction: () => void
  onCollectReward: (
    idempotencyKey: string
  ) => Promise<AccessPointInteractionResult>
  onClose: () => void
}
