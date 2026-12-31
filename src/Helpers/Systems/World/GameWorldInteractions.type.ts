import type {
  AccessPointInteractionResult,
  GameNotification
} from '../../../Types'

export type UseGameWorldInteractionsProps = {
  onTransition: () => void
  notifyGameEvent: (notification: GameNotification) => void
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

export type GameEventNotifier = (notification: GameNotification) => void
