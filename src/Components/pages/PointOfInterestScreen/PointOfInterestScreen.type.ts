import type {
  AccessPointInteractionResult,
  PointOfInterest
} from '../../../../Types'

export type PointOfInterestScreenProps = {
  point: PointOfInterest
  isSaving: boolean
  onCollectReward: (
    idempotencyKey: string
  ) => Promise<AccessPointInteractionResult>
  onClose: () => void
}
