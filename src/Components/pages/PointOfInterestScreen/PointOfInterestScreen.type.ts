import type { AccessPointInteractionResult } from '../../../../Types'

export type PointOfInterestScreenProps = {
  onCollectReward: (
    idempotencyKey: string
  ) => Promise<AccessPointInteractionResult>
}
