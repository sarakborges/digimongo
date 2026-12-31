import type { AccessPointInteractionResult } from '../../../Types'

export type UseGameWorldInteractionsProps = {
  onTransition: () => void
}

export type InteractionSelectionSetter<Value> = (
  value: Value | null
) => void

export type CollectPointOfInterestRewardVariables = {
  pointId: string
  idempotencyKey: string
}

export type CollectPointOfInterestRewardMutation = (
  variables: CollectPointOfInterestRewardVariables
) => Promise<AccessPointInteractionResult>

