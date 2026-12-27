import type { Dispatch, SetStateAction } from 'react'

import type {
  AccessPointInteractionResult,
  GameNotification
} from '../../../Types'

export type UseGameWorldInteractionsProps = {
  onTransition: () => void
  notifyGameEvent: (notification: GameNotification) => void
}

export type InteractionSelectionSetter<Value> = Dispatch<
  SetStateAction<Value | null>
>

export type CollectPointOfInterestRewardVariables = {
  pointId: string
  idempotencyKey: string
}

export type CollectPointOfInterestRewardMutation = (
  variables: CollectPointOfInterestRewardVariables
) => Promise<AccessPointInteractionResult>

export type GameEventNotifier = (notification: GameNotification) => void
